import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.timeslot import Timeslot
from backend.app.db import db


def test_timeslot_insert(app):
    with app.app_context():
        new_timeslot = Timeslot(start_hourtime="12:00", end_hourtime="13:00")
        db.session.add(new_timeslot)
        db.session.commit()

        assert new_timeslot.id is not None
        assert new_timeslot.start_hourtime == "12:00"
        assert new_timeslot.end_hourtime == "13:00"
