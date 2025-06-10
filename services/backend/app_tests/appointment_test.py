import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.appointment import Appointment
from backend.app.db import db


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
    with app.app_context():
        with client.session_transaction() as session:
            session["user_id"] = 3

        response = client.get("/appointment/for-logged-in-user")
        assert response
        assert response.status_code == 200

# def test_get_appointment_for_specialist(app, client):  # noqa: F811
#     with app.app_context():
#         with client.session_transaction() as session:
#             session["user_id"] = 2

#         response = client.get("/appointment/for-logged-in-specialist")
#         assert response.status_code == 200