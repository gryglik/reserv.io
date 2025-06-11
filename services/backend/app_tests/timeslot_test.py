import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.timeslot import Timeslot
from backend.app.db import db


def test_timeslot_insert(app):  # noqa: F811
    with app.app_context():
        new_timeslot = Timeslot(start_hourtime="12:00", end_hourtime="13:00")
        db.session.add(new_timeslot)
        db.session.commit()

        assert new_timeslot.id is not None
        assert new_timeslot.start_hourtime == "12:00"
        assert new_timeslot.end_hourtime == "13:00"


class TestGetFreeTimeslotsForSalonAndService:
    @staticmethod
    def test_is_free(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-salon-and-service?salon_id=1&service_id=1&start_date=2025-01-03&end_date=2025-01-03")
            assert response.status_code == 200
            assert response.json == [
                {
                    "date": "2025-01-03",
                    "slots": [
                        {
                            "specialist_id": 1,
                            "start_hour": "8:00",
                            "end_hour": "9:00",
                        }
                    ],
                }
            ]

    @staticmethod
    def test_is_not_free(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-salon-and-service?salon_id=1&service_id=1&start_date=2025-01-01&end_date=2025-01-01")
            assert response.status_code == 200
            assert response.json == [
                {
                    "date": "2025-01-01",
                    "slots": [],
                }
            ]

    @staticmethod
    def test_wrong_service(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-salon-and-service?salon_id=1&service_id=999&start_date=2025-01-01&end_date=2025-01-01")
            assert response.status_code == 404
            assert response.json == {"error": "No specialists found for this salon or service"}

    @staticmethod
    def test_wrong_dates(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-salon-and-service?salon_id=1&service_id=1&start_date=2025-01-02&end_date=2025-01-01")
            assert response.status_code == 400
            assert response.json == {"error": "Start date cannot be after end date"}


class TestGetFreeTimeslotForSpecialist:
    @staticmethod
    def test_is_free(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-specialist?specialist_id=1&start_date=2025-01-03&end_date=2025-01-03")
            assert response.status_code == 200
            assert response.json == [
                {
                    "date": "2025-01-03",
                    "slots": [
                        {
                            "start_hour": "8:00",
                            "end_hour": "9:00",
                        }
                    ],
                }
            ]

    @staticmethod
    def test_is_not_free(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-specialist?specialist_id=1&start_date=2025-01-01&end_date=2025-01-01")
            assert response.status_code == 200
            assert response.json == [
                {
                    "date": "2025-01-01",
                    "slots": [],
                }
            ]

    @staticmethod
    def test_wrong_specialist(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/timeslot/free/for-specialist?specialist_id=999&start_date=2025-01-01&end_date=2025-01-01")
            assert response.status_code == 404
            assert response.json == {"error": "No specialists found for this id"}
