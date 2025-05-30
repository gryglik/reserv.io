import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.service import Service
from backend.app.models.specialist import Specialist
from backend.app.models.offer import Offer
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.models.image import Image
from backend.app.models.images import Images

from backend.app.db import db


def test_owner_insert(app):  # noqa: F811
    u_owner = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        permissions_id=1
    )

    u_specialist = User(
        id=None,
        name="Maria",
        surname="Smert",
        phone="1234567891",
        email="maria@wp.pl",
        permissions_id=1
    )

    address = Address(
        street_name="Kwiatowa",
        street_number="12A",
        postcode="00-001",
        city="Warszawa",
        country="Polska"
    )

    owner = Owner(user=u_owner)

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

    specialist = Specialist(user=u_specialist, salon=salon, images=folder)

    offer = Offer(specialist=specialist, service=service1)

    with app.app_context():
        assert offer.id is None
        db.session.add(u_owner)
        db.session.add(u_specialist)
        db.session.add(address)
        db.session.add(owner)
        db.session.add(salon)
        db.session.add(specialist)
        db.session.add(service1)
        db.session.add(service2)
        db.session.add(offer)

        db.session.commit()

        assert offer.id is not None
        assert offer.specialist.user.name == "Maria"
        assert offer.service.salon.owner.user.name == "John"
        assert offer.service.cost == 190
        assert offer.service == service1
        assert offer.service != service2
