from flask import Blueprint, request

from ..db import db
from ..models import Timeslot, Appointment, Client, Specialist

bp = Blueprint("appointment", __name__, url_prefix="/appointment")


# URL
# /appointment/for-logged-in-user
@bp.route("/for-logged-in-user", methods=["GET"])
def get_appointments_for_user():
    """
    Get all appointments for the logged-in user.
    """
    user_id = db.session.get("user_id", type=int)
    if not user_id:
        return "User not logged in", 404

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()
    if not client_id:
        return "Client not registered as user", 404

    appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id).all()
    return {"appointments": [a.to_dict() for a in appointments]}


# URL
# /appointment/for-logged-in-specialist
@bp.route("/for-logged-in-specialist", methods=["GET"])
def get_appointments_for_specialist():
    """
    Get all appointments for the logged-in specialist.
    """
    user_id = db.session.get("user_id", type=int)
    if not user_id:
        return "User not logged in", 404

    specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == user_id).first()
    if not specialist_id:
        return "Specialist not registered as user", 404

    appointments = db.session.query(Appointment).filter(Appointment.specialist_id == specialist_id).all()
    return {"appointments": [a.to_dict() for a in appointments]}


# URL
# /appointment/for-salon?salon_id=1
@bp.route("/for-salon", methods=["GET"])
def get_appointments_for_salon():
    """
    Get all appointments for a specific salon.
    """
    salon_id = request.args.get("salon_id", type=int)
    if not salon_id:
        return "Salon ID is required", 400

    appointments = (
        db.session.query(Appointment)
        .join(Specialist, Appointment.specialist_id == Specialist.id)
        .filter(Specialist.salon_id == salon_id)
        .all()
    )

    return {"appointments": [a.to_dict() for a in appointments]}


# URL
# /appointments/make?specialist_id=1&service_id=2&date=2025-06-01&start_time=10:00&end_time=11:00
@bp.route("/make", methods=["POST"])
def make_appointment_for_user():
    """
    Create an appointment as user.
    """
    specialist_id = request.args.get("specialist_id", type=int)
    service_id = request.args.get("service_id", type=int)
    date_str = request.args.get("date")
    start_time = request.args.get("start_time")
    end_time = request.args.get("end_time")

    user_id = db.session.get("user_id", type=int)
    if not user_id:
        return "User not logged in", 404

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()
    if not client_id:
        return "Client not registered as user", 404

    timeslot_id = (
        db.session.query(Timeslot.id)
        .filter(
            Timeslot.start_time == start_time,
            Timeslot.end_time == end_time,
        )
        .first()
    )
    if not timeslot_id:
        return "No salon accepts such hours", 404

    appointment = Appointment(
        status="not confirmed",
        deposit_status="not paid",
        date=date_str,
        client_id=client_id,
        specialist_id=specialist_id,
        service_id=service_id,
        timeslot_id=timeslot_id,
    )
    db.session.add(appointment)
    db.session.commit()

    return "Appointment created successfully"


# URL
# /appointment/cancel?appointment_id=1
@bp.route("/cancel", methods=["POST"])
def cancel_appointment_for_user():
    """
    Cancel an appointment as user.
    """
    appointment_id = request.args.get("appointment_id", type=int)

    user_id = db.session.get("user_id", type=int)
    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()
    appointment = db.session.query(Appointment).get(appointment_id)

    if not appointment:
        return "Appointment not found", 404

    elif appointment.client_id != client_id:
        return "Appointment isn't yours", 404

    elif appointment.status == "cancelled":
        return "Appointment already cancelled", 404

    else:
        appointment.status = "cancelled"
        db.session.commit()
        return "Appointment cancelled successfully"


# URL
# /appointment/confirm?appointment_id=1
@bp.route("/confirm", methods=["POST"])
def confirm_appointment_for_specialist():
    """
    Confirm an appointment as specialist.
    """
    appointment_id = request.args.get("appointment_id", type=int)

    user_id = db.session.get("user_id", type=int)
    specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == user_id).first()
    appointment = db.session.query(Appointment).get(appointment_id)

    if not appointment:
        return "Appointment not found", 404

    elif appointment.specialist_id != specialist_id:
        return "Appointment isn't yours", 404

    elif appointment.status == "confirmed":
        return "Appointment already confirmed", 404

    else:
        appointment.status = "confirmed"
        db.session.commit()
        return "Appointment confirmed successfully"
