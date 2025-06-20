from flask import Blueprint, request, session
from ..db import db
from ..models import Timeslot, Appointment, Client, Specialist
from datetime import datetime, time, date


bp = Blueprint("appointment", __name__, url_prefix="/appointment")


def format_date(d):
    return d.strftime("%Y-%m-%d") if isinstance(d, (date, datetime)) else d


def format_time(t):
    return t.strftime("%H:%M") if isinstance(t, time) else t


def format_appointment(a):
    return {
        "id": a.id,
        "date": format_date(a.date),
        "status": a.status,
        "deposit_status": a.deposit_status,
        "client": a.client.user.name + " " + a.client.user.surname,
        "specialist": a.specialist.user.name + " " + a.specialist.user.surname,
        "specialist_id": a.specialist.id,
        "service": a.service.name,
        "service_id": a.service.id,
        "start_hour": format_time(a.timeslot.start_hourtime),
        "end_hour": format_time(a.timeslot.end_hourtime),
        "salon_id": a.specialist.salon.id,
    }


# URL
# /appointment/for-logged-in-user
@bp.route("/for-logged-in-user", methods=["GET"])
def get_appointments_for_user():
    """
    Get all appointments for the logged-in user.
    """
    user_id = session.get("user_id")
    if not user_id:
        return "User not logged in", 401

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()[0]
    if not client_id:
        return "Client not registered as user", 403

    appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id, Appointment.status != "cancelled").all()
    return [format_appointment(a) for a in appointments], 200


# URL
# appointment/past/for-logged-in-user
@bp.route("/past/for-logged-in-user", methods=["GET"])
def get_past_appointments_for_user():
    """
    Get all appointments for the logged-in user.
    """
    user_id = session.get("user_id")
    if not user_id:
        return "User not logged in", 401

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()[0]
    if not client_id:
        return "Client not registered as user", 403

    appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id, Appointment.date < datetime.now()).all()
    return [format_appointment(a) for a in appointments], 200


# URL
# /appointment/for-logged-in-specialist
@bp.route("/for-logged-in-specialist", methods=["GET"])
def get_appointments_for_specialist():
    """
    Get all appointments for the logged-in specialist.
    """
    user_id = session.get("user_id")
    if not user_id:
        return "User not logged in", 401

    specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == user_id).first()[0]
    if not specialist_id:
        return "Specialist not registered as user", 403

    appointments = db.session.query(Appointment).filter(Appointment.specialist_id == specialist_id, Appointment.status != "cancelled").all()
    return [format_appointment(a) for a in appointments], 200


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
    return [format_appointment(a) for a in appointments], 200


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

    user_id = session.get("user_id")
    if not user_id:
        return "User not logged in", 401

    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()[0]
    if not client_id:
        return "Client not registered as user", 403

    timeslot_id = (
        db.session.query(Timeslot.id)
        .filter(
            Timeslot.start_hourtime == start_time,
            Timeslot.end_hourtime == end_time,
        )
        .first()[0]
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

    return "Appointment created successfully", 200


# URL
# /appointment/cancel-as-user?appointment_id=1
@bp.route("/cancel-as-user", methods=["POST"])
def cancel_appointment_for_user():
    """
    Cancel an appointment as user.
    """
    appointment_id = request.args.get("appointment_id", type=int)

    user_id = session.get("user_id")
    client_id = db.session.query(Client.id).filter(Client.user_id == user_id).first()[0]
    appointment = db.session.query(Appointment).get(appointment_id)

    if not appointment:
        return "Appointment not found", 404

    elif appointment.client_id != client_id:
        return "Appointment isn't yours", 403

    elif appointment.status == "cancelled":
        return "Appointment already cancelled", 409

    else:
        appointment.status = "cancelled"
        db.session.commit()
        return "Appointment cancelled successfully", 200


# /appointment/cancel-as-specialist?appointment_id=1
@bp.route("/cancel-as-specialist", methods=["POST"])
def cancel_appointment_for_specialist():
    """
    Cancel an appointment as specialist.
    """
    appointment_id = request.args.get("appointment_id", type=int)

    user_id = session.get("user_id")
    specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == user_id).first()[0]
    appointment = db.session.query(Appointment).get(appointment_id)

    if not appointment:
        return "Appointment not found", 404

    elif appointment.specialist_id != specialist_id:
        return "Appointment isn't yours", 403

    elif appointment.status == "confirmed":
        return "Appointment already confirmed", 409

    else:
        appointment.status = "cancelled"
        db.session.commit()
        return "Appointment cancelled successfully", 200


# URL
# /appointment/confirm?appointment_id=1
@bp.route("/confirm", methods=["POST"])
def confirm_appointment_for_specialist():
    """
    Confirm an appointment as specialist.
    """
    appointment_id = request.args.get("appointment_id", type=int)

    user_id = session.get("user_id")
    specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == user_id).first()[0]
    appointment = db.session.query(Appointment).get(appointment_id)

    if not appointment:
        return "Appointment not found", 404

    elif appointment.specialist_id != specialist_id:
        return "Appointment isn't yours", 403

    elif appointment.status == "confirmed":
        return "Appointment already confirmed", 409

    else:
        appointment.status = "confirmed"
        db.session.commit()
        return "Appointment confirmed successfully", 200
