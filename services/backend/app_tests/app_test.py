import pytest   # noqa: F401
from backend.app import create_app
from backend.app.config import TestingConfig


def test_always_true():
    assert True


def test_app():
    app = create_app(TestingConfig)

    with app.test_client() as client:
        response = client.get('/hello')
        assert response.status_code == 200
        assert response.data == b'Hello'
