import pytest   # noqa: F401
from .app_test import client, app   # noqa: F401


def test_always_true():
    assert True


def test_user_details(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    session_cookie = response.headers.get('Set-Cookie', None)
    response = client.get('/user/details', headers={'Cookie': session_cookie})
    assert response.status_code == 200


def test_user_details_unauthorized(client):     # noqa: F811
    response = client.get('/user/details')
    assert response.status_code == 401
    assert response.data == b"Unauthorized"
    assert response.headers.get('Set-Cookie', None) is None
