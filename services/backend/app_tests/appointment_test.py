import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.appointment import Appointment
from backend.app.models.client import Client
from backend.app.models.specialist import Specialist
from backend.app.models.timeslot import Timeslot
from backend.app.db import db

from backend.app.models import Salon  # noqa: F401


def test_appointment_insert(app):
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
