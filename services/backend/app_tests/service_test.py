import pytest   # noqa: F401
from .app_test import app, client  # noqa: F401
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.models.service import Service
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_get_types(client):  # noqa: F811
    response = client.get('/info/types')

    assert response.status_code == 200

    data = response.get_json()
    assert isinstance(data, list)
    assert len(data) == 1


def test_service_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        permissions_id=1
    )

    address = Address(
        street_name="Kwiatowa",
        street_number="12A",
        postcode="00-001",
        city="Warszawa",
        country="Polska",
        latitude=50, 
        longitude=50)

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

    service1 = Service(
        id=None,
        name="Strzyżenie damskie Włosy do linii łopatek",
        description="Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost=190,
        time="1g",
        service_type_id=1,
        salon=salon
    )

    service2 = Service(
        id=None,
        name="Strzyżenie damskie Włosy do linii brody",
        description="Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost=150,
        time="1g",
        service_type_id=1,
        salon=salon
    )

    with app.app_context():
        db.session.add(user)
        db.session.add(owner)
        db.session.add(address),
        db.session.add(salon)
        db.session.add(service1)
        db.session.commit()

        assert service1.salon.owner.user.id is not None
        assert service1.salon.owner.user.surname == "Doe"
        assert service1.salon.type == "fryzjer"
        assert service1.salon.address.street_name == "Kwiatowa"
        assert service1.service_type.name == "Fryzjer"
        assert service2.cost == 150
        assert salon.services == [service1, service2]
