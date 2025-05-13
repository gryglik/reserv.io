import os
import pytest   # noqa: F401
from backend.app import create_app


def test_always_true():
    assert True


@pytest.fixture
def app():
    app = create_app({
        "TESTING": True,
        "SQLALCHEMY_DATABASE_URI": "sqlite:///:memory:",
        "SQLALCHEMY_TRACK_MODIFICATIONS": False,
        },
        instance_path=os.path.join(os.path.dirname(__file__), 'instance'))

    # should load insert data to db

    yield app

    os.rmdir(app.instance_path)


@pytest.fixture
def client(app):
    return app.test_client()


def test_hello_route(client):
    response = client.get('/hello')
    assert response.status_code == 200
    assert response.data == b'Hello'
