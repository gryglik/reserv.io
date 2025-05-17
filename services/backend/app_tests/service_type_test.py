import pytest  # noqa: F401
from .app_test import app  # noqa: F401
from backend.app.models.service_type import ServiceType
from backend.app.db import db


def test_service_type_insert(app):  # noqa: F811
    service_type = ServiceType(
        name="Haircut",
        image_path="images/haircut.jpg"
    )

    with app.app_context():
        db.session.add(service_type)
        db.session.commit()

        assert service_type.id is not None
        assert service_type.name == "Haircut"
        assert service_type.image_path == "images/haircut.jpg"
