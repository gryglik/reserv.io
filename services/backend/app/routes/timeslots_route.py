from flask import Blueprint, request

from ..db import db
from ..models import Specialist, Timeslot, Appointment, Availability, Offer, Client
from datetime import datetime, timedelta


bp = Blueprint("timeslots", __name__, url_prefix="/timeslots")


# URL
# /timeslots?salon_id=1&service_id=2&start_date=2025-06-01&end_date=2025-06-30
@bp.route("", methods=["GET"])
def get_free_timeslots_for_service():
    """
    Get available timeslots for specialists in a salon for a specific service within a date range.
    """
    salon_id = request.args.get("salon_id", type=int)
    service_id = request.args.get("service_id", type=int)
    start_date_str = request.args.get("start_date")
    end_date_str = request.args.get("end_date")

    start_date = datetime.strptime(start_date_str, "%Y-%m-%d")
    end_date = datetime.strptime(end_date_str, "%Y-%m-%d")

    staff = (
        db.session.query(Specialist)
        .join(Offer, Specialist.id == Offer.specialist_id)
        .filter(Specialist.salon_id == salon_id, Offer.service_id == service_id)
        .all()
    )
    if not staff:
        return "No specialists found for this salon or service", 404

    availability = []
    for date in (start_date + timedelta(days=i) for i in range((end_date - start_date).days + 1)):
        availability_for_date = {"date": date.date().isoformat(), "slots": []}
        for s in staff:
            booked_timeslots = (
                db.session.query(Appointment.timeslot_id)
                .filter(
                    Appointment.specialist_id == s.id,
                    Appointment.status != "cancelled",
                )
                .all()
            )
            specialist_timeslots = (
                db.session.query(Timeslot)
                .join(Availability, Timeslot.id == Availability.timeslot_id)
                .filter(Availability.specialist_id == s.id)
            )

            open_timeslots = specialist_timeslots.filter(Timeslot.id.notin_(booked_timeslots))
            slots = []
            for timeslot in open_timeslots:
                slots.append({"start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime})

                availability_for_date["slots"].append(
                    {
                        "specialist_id": s.id,
                        "timeslot_id": timeslot.id,
                        "start_hour": timeslot.start_hourtime,
                        "end_hour": timeslot.end_hourtime,
                    }
                )

        availability.append(availability_for_date)

    return availability


# URL
# timeslots?specialist_id=1&start_date=2025-01-01&end_date=2025-01-01
@bp.route("", methods=["GET"])
def get_free_timeslots_for_specialist():
    """
    Get available timeslots for a specific specialist within a date range.
    """
    specialist_id = request.args.get("specialist_id", type=int)
    start_date = request.args.get("start_date")
    end_date = request.args.get("end_date")

    booked_timeslots = (
        db.session.query(Appointment.timeslot_id)
        .filter(
            Appointment.specialist_id == specialist_id,
            Appointment.status != "cancelled",
        )
        .all()
    )

    start_date = datetime.strptime(start_date, "%Y-%m-%d")
    end_date = datetime.strptime(end_date, "%Y-%m-%d")
    specialist_timeslots = (
        db.session.query(Timeslot)
        .join(Availability, Timeslot.id == Availability.timeslot_id)
        .filter(Availability.specialist_id == specialist_id)
    )

    availability = []
    for date in (start_date + timedelta(days=i) for i in range((end_date - start_date).days + 1)):
        open_timeslots = specialist_timeslots.filter(Timeslot.id.notin_(booked_timeslots))
        slots = []
        for timeslot in open_timeslots:
            slots.append(
                {"timeslot_id": timeslot.id, "start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime}
            )

        availability.append(
            {
                "date": date.date().isoformat(),
                "slots": slots,
            }
        )

    return availability
