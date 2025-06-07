import pytest   # noqa: F401
from .app_test import client, app   # noqa: F401


def test_create_salon_not_logged_in(client):     # noqa: F811
    response = client.post('/create/salon', json={
        "name": "Salon Urody Bella",
        "type": "Fryzjer",
        "description": "Nowoczesny salon fryzjerski i kosmetyczny",
        "street_name": "ul. Piękna",
        "street_number": "15A",
        "postcode": "00-549",
        "city": "Warszawa",
        "country": "Polska"
    })

    assert response.status_code == 401
    assert response.data == b"You are not logged in"


def test_create_salon_not_owner(client):     # noqa: F811
    response = client.post('/auth/register/client', json={
        "name": "Zuzanna",
        "surname": "Waszczuk",
        "phone": "9999999999",
        "email": "zuzaw@email.com",
        "password": "zuzapass"
    })

    response = client.post('/auth/login', json={
        "email": "zuzaw@email.com",
        "password": "zuzapass"
    })

    assert response.status_code == 200

    response = client.post('/create/salon', json={
        "name": "Salon Urody Bella",
        "type": "Fryzjer",
        "description": "Nowoczesny salon fryzjerski i kosmetyczny",
        "street_name": "ul. Piękna",
        "street_number": "15A",
        "postcode": "00-549",
        "city": "Warszawa",
        "country": "Polska"
    })

    assert response.status_code == 401
    assert response.data == b"You are not logged in"