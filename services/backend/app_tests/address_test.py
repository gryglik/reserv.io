import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from sqlalchemy.exc import IntegrityError
from backend.app.models.address import Address
from backend.app.db import db


def test_address_insert(app):  # noqa: F811
    address = Address(
        street_name="Kwiatowa",
        street_number="12A",
        postcode="00-001",
        city="Warszawa",
        country="Polska",
        latitude=50,
        longitude=50)

    with app.app_context():
        db.session.add(address)
        db.session.commit()

        assert address.id is not None
        assert address.street_name == "Kwiatowa"
        assert address.city == "Warszawa"


def test_address_insert_missing_field(app):  # noqa: F811
    invalid_address = Address(
        street_name=None,
        street_number="12A",
        postcode="00-001",
        city="Warszawa",
        country="Polska"
    )

    with app.app_context():
        db.session.add(invalid_address)

        with pytest.raises(IntegrityError):
            db.session.commit()
