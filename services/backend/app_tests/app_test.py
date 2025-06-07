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
        "DB_INSERT_DATA_PATH": "../app_tests/insert_data_test.sql",
        "DB_DROP_CREATE_MODE": True,
        "DEBUG": True,
        },
        instance_path=os.path.join(os.path.dirname(__file__), 'instance'))

    yield app

    os.rmdir(app.instance_path)


@pytest.fixture
def client(app):
    return app.test_client()


def test_default_route(client):
    response = client.get('/')
    assert response.status_code == 200
    assert response.data == b'API is running'
