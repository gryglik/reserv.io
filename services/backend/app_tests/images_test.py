import pytest   # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_address_insert(app):  # noqa: F811
    folder = Images()
    image = Image(path="fryzjer.jpg")
    image2 = Image(path="barber.jpg")

    folder.images.append(image)
    folder.images.append(image2)

    with app.app_context():
        db.session.add(folder)
        db.session.commit()

        assert image.id is not None
        assert image.path == "fryzjer.jpg"
        assert image.images_id == folder.id
        assert folder.images[0].path == "fryzjer.jpg"
        assert folder.images[1].path == "barber.jpg"
