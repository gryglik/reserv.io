import pytest  # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.user import User
from backend.app.models.address import Address
from backend.app.models.client import Client
from backend.app.db import db


def test_client_insert(app):
    user = User(
        name="Jan",
        surname="Kowalski",
        email="jan.kowalski@example.com",
        phone="123456789",
        # permissions_id=1,
    )
    address = Address(street_name="Kwiatowa", street_number="12A", postcode="00-001", city="Warszawa", country="Polska")

    with app.app_context():
        db.session.add(user)
        db.session.add(address)
        db.session.commit()

        client = Client(user_id=user.id, address_id=address.id)
        db.session.add(client)
        db.session.commit()

        assert client.id is not None
        assert client.user_id == user.id
        assert client.address_id == address.id
