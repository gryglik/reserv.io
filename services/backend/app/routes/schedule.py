from flask import Blueprint

from ..db import db
from ..models import Specialist, Timeslot, Appointment, Availability, Offer

bp = Blueprint("schedule", __name__, url_prefix="/schedule")


@bp.route("/salon/<int:salon_id>/service/<int:service_id>", methods=["GET"])
def get_timeslots_for_service(salon_id, service_id):
    staff = (
        db.session.query(Specialist)
        .join(Offer, Specialist.id == Offer.specialist_id)
        .filter(Specialist.salon_id == salon_id, Offer.service_id == service_id)
        .all()
    )
    if not staff:
        return "No specialists found for this salon or service", 404

    response_data = []
    for s in staff:
        booked_timeslot_ids = (
            db.session.query(Appointment.timeslot_id)
            .filter(Appointment.specialist_id == s.id, Appointment.status != "cancelled")
            .all()
        )
        available_timeslots = (
            db.session.query(Timeslot)
            .join(Availability, Timeslot.id == Availability.timeslot_id)
            .filter(Availability.specialist_id == s.id, ~Timeslot.id.in_(booked_timeslot_ids))
            .all()
        )

        response_data.append(
            {
                "specialist_id": s.id,
                "timeslots": [
                    {
                        "id": timeslot.id,
                        "start_time": timeslot.start_time.isoformat(),
                        "end_time": timeslot.end_time.isoformat(),
                    }
                    for timeslot in available_timeslots
                ],
            }
        )

    return response_data
