import pytest  # noqa: F401
from .app_test import app, client  # noqa: F401
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_get_top_salon(client):  # noqa: F811
    response = client.get('/salon/top/1')

    assert response.status_code == 200

    data = response.get_json()
    assert isinstance(data, list)
    assert len(data) == 1
    assert len(data[0]) == 9

    if data:
        salon = data[0]
        assert "id" in salon
        assert "name" in salon
        assert "description" in salon or "address" in salon


def test_get_salon_by_type(client):  # noqa: F811
    response = client.get('/salon/type/?type_name=Fryzjer')

    assert response.status_code == 200

    data = response.get_json()
    assert isinstance(data, list)
    assert len(data) == 1
    assert len(data[0]) == 9


def test_get_top_salon_not_enough(client):  # noqa: F811
    response = client.get('/salon/top/3')

    assert response.status_code == 404


def test_salon_owner_insert(app):  # noqa: F811
    user = User(id=None, name="John", surname="Doe", phone="1234567890", email="", permissions_id=1)

    address = Address(street_name="Kwiatowa", street_number="12A", postcode="00-001", city="Warszawa", country="Polska")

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
        address=address
    )

    with app.app_context():
        db.session.add(user)
        db.session.add(owner)
        db.session.add(address),
        db.session.add(salon)
        db.session.commit()

        assert salon.id is not None
        assert salon.owner.user.id is not None
        assert salon.owner.user.surname == "Doe"
        assert salon.type == "fryzjer"
        assert salon.phone == "+48 123 456 789"
        assert salon.description != "nic"
        assert salon.address.street_name == "Kwiatowa"
        assert salon.images.images[0].path == "fryzjer.jpg"
        assert salon.images.images[1].path == "barber.jpg"


def test_salon_owner_insert(app):  # noqa: F811
    user = User(id=None, name="John", surname="Doe", phone="1234567890", email="", permissions_id=1)

    address = Address(street_name="Kwiatowa", street_number="12A", postcode="00-001", city="Warszawa", country="Polska",
                      latitude=50, longitude=50)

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

    with app.app_context():
        db.session.add(user)
        db.session.add(owner)
        db.session.add(address),
        db.session.add(salon)
        db.session.commit()

        assert salon.id is not None
        assert salon.owner.user.id is not None
        assert salon.owner.user.surname == "Doe"
        assert salon.type == "fryzjer"
        assert salon.phone == "+48 123 456 789"
        assert salon.description != "nic"
        assert salon.address.street_name == "Kwiatowa"
        assert salon.images.images[0].path == "fryzjer.jpg"
        assert salon.images.images[1].path == "barber.jpg"


class TestGetLastWeekIncome:
    @staticmethod
    def test_get_last_week_incomes(app):  # noqa: F811
        response = app.test_client().get("/salon/last-week-incomes?salon_id=1")
        assert len(response.json) == 7
        assert response.status_code == 200
