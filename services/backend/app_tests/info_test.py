import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.service_type import ServiceType
from backend.app.models.image import Image
from backend.app.models.images import Images
from backend.app.models.user import User
from backend.app.models.owner import Owner
from backend.app.models.salon import Salon
from backend.app.models.address import Address
from backend.app.db import db


def test_get_service_types(client, app):  # noqa: F811
    image1 = Image(path="haircut.jpg")
    images1 = Images(images=[image1])
    image2 = Image(path="massage.jpg")
    images2 = Images(images=[image2])

    with app.app_context():
        db.session.query(ServiceType).delete()

        service1 = ServiceType(name="Haircut", images=images1)
        service2 = ServiceType(name="Massage", images=images2)
        db.session.add_all([service1, service2])
        db.session.commit()

    response = client.get('/info/types')

    assert response.status_code == 200
    data = response.get_json()

    assert isinstance(data, list)
    assert len(data) == 2

    names = {item["name"] for item in data}
    assert "Haircut" in names
    assert "Massage" in names

    for item in data:
        assert item["image_url"].startswith("http")
        assert item["image_url"].endswith(".jpg")
