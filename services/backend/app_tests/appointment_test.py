import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.appointment import Appointment
from backend.app.models.client import Client
from backend.app.models.specialist import Specialist
from backend.app.models.timeslot import Timeslot
from backend.app.db import db


def test_appointment_insert(app):
    client_obj = Client(user_id=2, address_id=2)
    specialist = Specialist(user_id=2, salon_id=1, images_id=1)
    timeslot = Timeslot(start_hourtime="10:00", end_hourtime="11:00")
    date = "2023-10-01"
    service_id = 1

    with app.app_context():
        db.session.add(client_obj)
        db.session.add(specialist)
        db.session.add(timeslot)
        db.session.commit()

        appointment = Appointment(
            status="confirmed",
            deposit_status="paid",
            client_id=client_obj.id,
            specialist_id=specialist.id,
            timeslot_id=timeslot.id,
            date=date,
            service_id=service_id,
            # TODO: add review
            # review_id=None,
        )
        db.session.add(appointment)
        db.session.commit()

        assert appointment.id is not None
        assert appointment.client_id == client_obj.id
        assert appointment.specialist_id == specialist.id
        assert appointment.timeslot_id == timeslot.id
        assert appointment.date == date
        assert appointment.service_id == service_id
