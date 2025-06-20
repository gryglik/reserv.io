import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models import Appointment, Client, Specialist
from backend.app.db import db
from datetime import datetime, date


def test_appointment_insert(app):  # noqa: F811
    appointment = Appointment(
        status="confirmed",
        deposit_status="paid",
        client_id=1,
        specialist_id=1,
        timeslot_id=1,
        date="2025-01-02",
        service_id=1,
        # TODO: add review
        # review_id=None,
    )
    with app.app_context():
        db.session.add(appointment)
        db.session.commit()

        appointment = db.session.query(Appointment).filter(Appointment.id == appointment.id).one_or_none()
        assert appointment.id is not None
        assert appointment.client_id == 1
        assert appointment.specialist_id == 1
        assert appointment.timeslot_id == 1
        assert appointment.date == "2025-01-02"
        assert appointment.service_id == 1


def test_get_appointment_for_user(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 3

    response = client.get("/appointment/for-logged-in-user")

    with app.app_context():
        client_id = db.session.query(Client.id).filter(Client.user_id == 3).first()[0]
        appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id, Appointment.status != "cancelled").all()
        assert response.status_code == 200
        assert [
            {
                "id": a.id,
                "date": a.date,
                "status": a.status,
                "deposit_status": a.deposit_status,
                "client": a.client.user.name + " " + a.client.user.surname,
                "specialist": a.specialist.user.name + " " + a.specialist.user.surname,
                "specialist_id": a.specialist.id,
                "service_id": a.service.id,
                "salon_id": a.specialist.salon.id,
                "service": a.service.name,
                "start_hour": a.timeslot.start_hourtime,
                "end_hour": a.timeslot.end_hourtime,
            }
            for a in appointments
        ] == response.get_json()


def test_get_past_appointment_for_user(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 3

    response = client.get("/appointment/for-logged-in-user")

    assert response.status_code == 200
    for a in response.get_json():
        assert a["date"] < date.today().isoformat()


def test_get_appointment_for_specialist(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 2

    response = client.get("/appointment/for-logged-in-specialist")

    with app.app_context():
        specialist_id = db.session.query(Specialist.id).filter(Specialist.user_id == 2).first()[0]
        appointments = db.session.query(Appointment).filter(Appointment.specialist_id == specialist_id).all()
        assert response.status_code == 200
        assert [
            {
                "id": a.id,
                "date": a.date,
                "status": a.status,
                "deposit_status": a.deposit_status,
                "client": a.client.user.name + " " + a.client.user.surname,
                "specialist": a.specialist.user.name + " " + a.specialist.user.surname,
                "specialist_id": a.specialist.id,
                "service_id": a.service.id,
                "salon_id": a.specialist.salon.id,
                "service": a.service.name,
                "start_hour": a.timeslot.start_hourtime,
                "end_hour": a.timeslot.end_hourtime,
            }
            for a in appointments
        ] == response.get_json()


def test_make_appointment_for_user(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 3

    with app.app_context():
        client_id = db.session.query(Client.id).filter(Client.user_id == 3).first()[0]
        appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id).all()
        starting_count = len(appointments)

        response = client.post("/appointment/make?specialist_id=1&service_id=1&date=2025-01-02&start_time=8:00&end_time=9:00")
        assert response.status_code == 200
        assert response.data.decode() == "Appointment created successfully"

        appointments = db.session.query(Appointment).filter(Appointment.client_id == client_id).all()
        assert len(appointments) == starting_count + 1
        assert appointments[3].specialist_id == 1
        assert appointments[3].service_id == 1
        assert appointments[3].date == "2025-01-02"
        assert appointments[3].timeslot.start_hourtime == "8:00"
        assert appointments[3].timeslot.end_hourtime == "9:00"


def test_cancel_appointment_for_user(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 3

    with app.app_context():
        a = db.session.query(Appointment).filter(Appointment.id == 1).one_or_none()
        assert a.status == "confirmed"

        response = client.post("/appointment/cancel-as-user?appointment_id=1")
        assert response.status_code == 200
        assert response.data.decode() == "Appointment cancelled successfully"

        a = db.session.query(Appointment).filter(Appointment.id == 1).one_or_none()
        assert a.status == "cancelled"


def test_confirm_appointment_for_specialist(app, client):  # noqa: F811
    with client.session_transaction() as session:
        session["user_id"] = 2

    with app.app_context():
        a = db.session.query(Appointment).filter(Appointment.id == 2).one_or_none()
        assert a.status == "not confirmed"

        response = client.post("/appointment/confirm?appointment_id=2")
        assert response.status_code == 200
        assert response.data.decode() == "Appointment confirmed successfully"

        a = db.session.query(Appointment).filter(Appointment.id == 2).one_or_none()
        assert a.status == "confirmed"
