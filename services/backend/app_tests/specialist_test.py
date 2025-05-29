import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.user import User
from backend.app.models.specialist import Specialist
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_specialist_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        # permissions_id=1
    )

    address = Address(
        street_name="Kwiatowa",
        street_number="12A",
        postcode="00-001",
        city="Warszawa",
        country="Polska"
    )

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

    specialist = Specialist(user=user, salon=salon, images=folder)

    with app.app_context():
        db.session.add(user)
        db.session.add(salon)
        db.session.add(specialist)
        db.session.commit()

        assert specialist.user.id is not None
        assert specialist.user.name == "John"
        assert specialist.images.images[0].path == "fryzjer.jpg"
