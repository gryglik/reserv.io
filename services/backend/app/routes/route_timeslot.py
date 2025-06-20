from flask import Blueprint, request

from ..db import db
from ..models import Specialist, Timeslot, Appointment, Availability, Offer
from datetime import datetime, timedelta, time


bp = Blueprint("timeslot", __name__, url_prefix="/timeslot")


def format_time(t):
    return t.strftime("%H:%M") if isinstance(t, time) else t


# URL
# /timeslot/free/for-salon-and-service?salon_id=1&service_id=2&start_date=2025-06-01&end_date=2025-06-30
@bp.route("/free/for-salon-and-service", methods=["GET"])
def get_free_timeslots_for_salon_and_service():
    """
    Get available timeslots for specialists in a salon for a specific service within a date range.
    """
    salon_id = request.args.get("salon_id", type=int)
    service_id = request.args.get("service_id", type=int)
    start_date_str = request.args.get("start_date")
    end_date_str = request.args.get("end_date")

    start_date = datetime.strptime(start_date_str, "%Y-%m-%d")
    end_date = datetime.strptime(end_date_str, "%Y-%m-%d")
    if start_date > end_date:
        return {"error": "Start date cannot be after end date"}, 400
    date_range = ((start_date + timedelta(days=i)).date().isoformat() for i in range((end_date - start_date).days + 1))

    staff = (
        db.session.query(Specialist)
        .join(Offer, Specialist.id == Offer.specialist_id)
        .filter(Specialist.salon_id == salon_id, Offer.service_id == service_id)
        .all()
    )
    if not staff:
        return {"error": "No specialists found for this salon or service"}, 404

    availability = []
    for date in date_range:
        availability_for_date = {"date": date, "slots": []}
        for s in staff:
            booked_timeslot_ids = [
                row[0]
                for row in (
                    db.session.query(Appointment.timeslot_id)
                    .filter(Appointment.specialist_id == s.id, Appointment.status != "cancelled", Appointment.date == date)
                    .all()
                )
            ]
            open_timeslots = (
                db.session.query(Timeslot)
                .join(Availability, Timeslot.id == Availability.timeslot_id)
                .filter(
                    Availability.specialist_id == s.id,
                    Timeslot.id.notin_(booked_timeslot_ids),
                )
            )

            slots = []
            for timeslot in open_timeslots:
                slots.append({"start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime})

                availability_for_date["slots"].append(
                    {
                        "specialist_id": s.id,
                        "start_hour": format_time(timeslot.start_hourtime),
                        "end_hour": format_time(timeslot.end_hourtime),
                    }
                )

        availability.append(availability_for_date)

    return availability, 200


# URL
# /timeslot/free/for-specialist?specialist_id=1&start_date=2025-01-01&end_date=2025-01-01
@bp.route("/free/for-specialist", methods=["GET"])
def get_free_timeslots_for_specialist():
    """
    Get available timeslots for a specific specialist within a date range.
    """
    specialist_id = request.args.get("specialist_id", type=int)
    start_date_str = request.args.get("start_date")
    end_date_str = request.args.get("end_date")

    specialist = db.session.query(Specialist).filter(Specialist.id == specialist_id).first()
    if not specialist:
        return {"error": "No specialists found for this id"}, 404

    start_date = datetime.strptime(start_date_str, "%Y-%m-%d")
    end_date = datetime.strptime(end_date_str, "%Y-%m-%d")
    if start_date > end_date:
        return {"error": "Start date cannot be after end date"}, 400
    date_range = ((start_date + timedelta(days=i)).date().isoformat() for i in range((end_date - start_date).days + 1))

    availability = []
    for date in date_range:
        availability_for_date = {"date": date, "slots": []}
        booked_timeslot_ids = [
            row[0]
            for row in (
                db.session.query(Appointment.timeslot_id)
                .filter(Appointment.specialist_id == specialist_id, Appointment.status != "cancelled", Appointment.date == date)
                .all()
            )
        ]
        open_timeslots = (
            db.session.query(Timeslot)
            .join(Availability, Timeslot.id == Availability.timeslot_id)
            .filter(
                Availability.specialist_id == specialist_id,
                Timeslot.id.notin_(booked_timeslot_ids),
            )
        )

        slots = []
        for timeslot in open_timeslots:
            slots.append({"start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime})

            availability_for_date["slots"].append(
                {
                    "start_hour": format_time(timeslot.start_hourtime),
                    "end_hour": format_time(timeslot.end_hourtime),
                }
            )

        availability.append(availability_for_date)

    return availability, 200
