import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.availability import Availability
from backend.app.models.timeslot import Timeslot
from backend.app.models.specialist import Specialist
from backend.app.db import db


def test_availability_insert(app):
    timeslot = Timeslot(start_hourtime="09:00", end_hourtime="10:00")
    specialist = Specialist(user_id=2, salon_id=1, images_id=1)

    with app.app_context():
        db.session.add(timeslot)
        db.session.add(specialist)
        db.session.commit()

        availability = Availability(timeslot_id=timeslot.id, specialist_id=specialist.id)
        db.session.add(availability)
        db.session.commit()

        assert availability.id is not None
        assert availability.timeslot_id == timeslot.id
        assert availability.specialist_id == specialist.id
