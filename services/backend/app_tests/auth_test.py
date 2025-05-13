import pytest   # noqa: F401
from .app_test import client, app   # noqa: F401


def test_always_true():
    assert True


def test_register_and_login_successful(client):     # noqa: F811
    response = client.post('/auth/register', json={
        "name": "John",
        "surname": "Doe",
        "phone": "1234567890",
        "email": "example@example.com",
        "password": "password123"
    })

    assert response.status_code == 201

    response = client.post('/auth/login', json={
        "email": "example@example.com",
        "password": "password123"
    })

    assert response.status_code == 201
