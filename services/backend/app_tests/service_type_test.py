import pytest  # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.service_type import ServiceType
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.db import db


def test_service_type_insert(app):  # noqa: F811
    folder = Images()
    image = Image(path="images/haircut.jpg")
    folder.images.append(image)

    service_type = ServiceType(
        name="Haircut",
        images=folder
    )

    with app.app_context():
        db.session.add(service_type)
        db.session.commit()

        assert service_type.id is not None
        assert service_type.name == "Haircut"
        assert service_type.images.images[0].path == "images/haircut.jpg"
