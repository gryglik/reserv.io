import pytest  # noqa: F401
from .app_test import app, client  # noqa: F401
from backend.app.models.user import User
from backend.app.models.specialist import Specialist
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_specialist_insert(app):  # noqa: F811
    user = User(id=None, name="John", surname="Doe", phone="1234567890", email="", permissions_id=1)

    address = Address(street_name="Kwiatowa", street_number="12A", postcode="00-001", city="Warszawa", country="Polska", latitude=50,  longitude=50)

    owner = Owner(user=user)

    folder = Images()
    image = Image(path="fryzjer.jpg")
    image2 = Image(path="barber.jpg")
    folder.images.append(image)
    folder.images.append(image2)

    salon = Salon(
        id=None,
        name="Wolę kręcone",
        images=folder,
        type="fryzjer",
        description="Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone",
        phone="+48 123 456 789",
        owner=owner,
        address=address,
    )

    specialist = Specialist(user=user, salon=salon, images=folder)

    with app.app_context():
        db.session.add(user)
        db.session.add(salon)
        db.session.add(specialist)
        db.session.commit()

        assert specialist.user.id is not None
        assert specialist.user.name == "John"
        assert specialist.images.images[0].path == "fryzjer.jpg"


class TestGetSpecialistsForSalon:
    @staticmethod
    def test_get_specialists(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/specialist?salon_id=1")
            assert response.status_code == 200
            assert response.json["specialists"] is not None
            assert response.json["specialists"][0]["id"] == 1

    @staticmethod
    def test_get_specialists_no_salon(app, client):  # noqa: F811
        with app.app_context():
            response = client.get("/specialist?salon_id=9999")  # Non-existing salon
            assert response.status_code == 404
            assert response.json == {"error": "Invalid salon ID"}


class TestDeleteSpecialist:
    @staticmethod
    def test_delete_specialist(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            specialists = db.session.query(Specialist).filter(Specialist.id == 1).one_or_none()
            assert specialists is not None

            response = client.get("/specialist/delete?specialist_id=1")
            assert response.status_code == 200
            assert response.json["message"] == "Specialist deleted successfully"

            specialists = db.session.query(Specialist).filter(Specialist.id == 1).one_or_none()
            assert specialists is None

    @staticmethod
    def test_delete_specialist_not_found(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            response = client.get("/specialist/delete?specialist_id=9999")  # Non-existing specialist
            assert response.status_code == 404
            assert response.json == {"error": "Specialist not found"}

    @staticmethod
    def test_delete_specialist_not_owner(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 3  # User not an owner

        with app.app_context():
            response = client.get("/specialist/delete?specialist_id=1")
            assert response.status_code == 404
            assert response.json == {"error": "User not registered as owner"}

    @staticmethod
    def test_delete_specialist_not_belonging_to_salon(app, client):  # noqa: F811
        mock_salon = Salon(
            id=2,
            name="test_text",
            type="test_text",
            description="test_text",
            phone="123456789",
            images_id=1,
            owner_id=2,
            address_id=1,
        )
        mock_specialist = Specialist(id=2, user_id=4, salon_id=2, salon=mock_salon, images_id=1)

        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            db.session.add(mock_salon)
            db.session.add(mock_specialist)
            db.session.commit()

            response = client.get("/specialist/delete?specialist_id=2")
            assert response.status_code == 404
            assert response.json == {"error": "This specialist doesn't belong to your salon"}


class TestAddSpecialist:
    @staticmethod
    def test_add_specialist(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            s_count = len(db.session.query(Specialist).all())
            response = client.post("/specialist/add?email=test_email4&salon_id=1&images_id=1")
            assert response.status_code == 200
            assert response.json["message"] == "Specialist added successfully"

            specialists = db.session.query(Specialist).all()
            assert len(specialists) == s_count + 1

    @staticmethod
    def test_add_specialist_not_your_salon(app, client):  # noqa: F811
        mock_salon = Salon(
            id=2,
            name="test_text",
            type="test_text",
            description="test_text",
            phone="123456789",
            images_id=1,
            owner_id=2,
            address_id=1,
        )

        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            db.session.add(mock_salon)
            db.session.commit()

            response = client.post("/specialist/add?email=test_email4&salon_id=2&images_id=1")
            assert response.status_code == 404
            assert response.json == {"error": "This salon doesn't belong to you"}
