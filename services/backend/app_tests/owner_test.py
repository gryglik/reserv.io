import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.db import db


def test_owner_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        # permissions_id=1
    )

    owner = Owner(user=user)

    with app.app_context():
        db.session.add(user)
        db.session.add(owner)
        db.session.commit()

        assert owner.user.id is not None
        assert owner.user.name == "John"
