import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.db import db


def test_salon_owner_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        permissions_id=1
    )

    owner = Owner(user=user)

    salon = Salon(
        id=None,
        name="Wolę kręcone",
        image_paths=["wole_krecone.jpg"],
        type="fryzjer",
        description="Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone",
        phone="+48 123 456 789",
        owner=owner
    )

    with app.app_context():
        db.session.add(user)
        db.session.add(owner)
        db.session.add(salon)
        db.session.commit()

        assert salon.owner.user.id is not None
        assert salon.owner.user.surname == "Doe"
        assert salon.type == "fryzjer"
        assert salon.phone == "+48 123 456 789"
        assert salon.description != "nic"
