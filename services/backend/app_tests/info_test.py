import pytest  # noqa: F401
from .app_test import client, app  # noqa: F401
from backend.app.models.service_type import ServiceType
from backend.app.db import db


def test_get_service_types(client, app):  # noqa: F811
    with app.app_context():
        db.session.query(ServiceType).delete()

        service1 = ServiceType(name="Haircut", image_path="haircut.jpg")
        service2 = ServiceType(name="Massage", image_path="massage.jpg")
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
