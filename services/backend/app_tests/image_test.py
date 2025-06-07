import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.image import Image
from backend.app.db import db


def test_address_insert(app):  # noqa: F811
    image = Image(
        path="fryzjer.jpg",
    )

    with app.app_context():
        db.session.add(image)
        db.session.commit()

        assert image.id is not None
        assert image.path == "fryzjer.jpg"
