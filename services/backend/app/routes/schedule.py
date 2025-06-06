from flask import Blueprint

from ..db import db
from ..models import Specialist, Timeslot, Appointment, Availability, Offer, Client
from datetime import datetime, timedelta

bp = Blueprint("schedule", __name__, url_prefix="/schedule")


@bp.route(
    "/salon/<int:salon_id>/service/<int:service_id>/start-date/<string:start_date>/end-date/<string:end_date>",
    methods=["GET"],
)
def get_timeslots_for_service(salon_id, service_id, start_date, end_date):
    start_date = datetime.strptime(start_date, "%Y-%m-%d")
    end_date = datetime.strptime(end_date, "%Y-%m-%d")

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
                    {"specialist_id": s.id, "start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime}
                )

        availability.append(availability_for_date)

    return availability


@bp.route(
    "/get-timeslots/specialist/<int:specialist_id>/start-date/<string:start_date>/end-date/<string:end_date>",
    methods=["GET"],
)
def get_timeslots_for_specialist(specialist_id: int, start_date: str, end_date: str):
    """
    ISO 8601 format for date strings
    """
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
            slots.append({"start_hour": timeslot.start_hourtime, "end_hour": timeslot.end_hourtime})

        availability.append(
            {
                "date": date.date().isoformat(),
                "slots": slots,
            }
        )

    return availability


@bp.route(
    "/make-appointment/specialist/<int:specialist_id>/user/<int:user_id>/start-time/<string:start_time>/end-time/<string:end_time>",
    methods=["POST"],
)
def make_appointment(specialist_id, user_id, start_time, end_time):
    """
    Create an appointment for a specialist.
    """
    timeslot_id = (
        db.session.query(Timeslot.id)
        .filter(
            Timeslot.start_time == start_time,
            Timeslot.end_time == end_time,
        )
        .first()
    )

    if not timeslot_id:
        return "Timeslot not found", 404

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()
    if not client_id:
        return "Client not found", 404

    appointment = Appointment(
        status="to_be_realized",
        deposit_status="not_paid",
        client_id=client_id,
        specialist_id=specialist_id,
        timeslot_id=timeslot_id,
    )
    db.session.add(appointment)
    db.session.commit()

    return "Appointment created successfully", 201
