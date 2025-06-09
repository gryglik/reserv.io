import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.service_type import ServiceType
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.db import db


def test_get_service_types(client, app):  # noqa: F811
    image1 = Image(path="haircut.jpg")
    images1 = Images(images=[image1])
    image2 = Image(path="massage.jpg")
    images2 = Images(images=[image2])

    with app.app_context():
        db.session.query(ServiceType).delete()

        service1 = ServiceType(name="Haircut", images=images1)
        service2 = ServiceType(name="Massage", images=images2)
        db.session.add_all([service1, service2])
        db.session.commit()

    response = client.get('/info/types')

    assert response.status_code == 200
    data = response.get_json()

    assert isinstance(data, list)
    assert len(data) == 2

    names = {item["name"] for item in data}
    assert "Haircut" in names
    assert "Massage" in names

    for item in data:
        assert item["image_url"].startswith("http")
        assert item["image_url"].endswith(".jpg")


def test_get_salon_info(client, app):  # noqa: F811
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
        db.session.add(salon)
        db.session.commit()
        assert salon.id is not None
        assert salon.owner.user.surname == "Doe"

    response = client.get('/salon?salon_id=2')

    assert response.status_code == 200
    data = response.get_json()

    assert isinstance(data, dict)
    assert len(data) == 8

    assert data["name"] == "Wolę kręcone"


def test_get_salon_nonexesitent_salon(client, app):  # noqa: F811
    response = client.get('/info/salon/2')

    assert response.status_code == 404


def test_get_salons_by_owner(client, app):  # noqa: F811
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
        db.session.add(salon)
        db.session.commit()
        assert salon.id is not None
        assert salon.owner.id == 2
        assert salon.owner.user.surname == "Doe"

    response = client.get('/salon/owner?owner_id=2')

    assert response.status_code == 200
    data = response.get_json()

    assert isinstance(data, list)
    assert len(data) == 1

    assert data[0]["name"] == "Wolę kręcone"
