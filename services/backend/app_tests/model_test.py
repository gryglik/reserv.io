import pytest   # noqa: F401
from .app_test import app, client   # noqa: F401
from backend.app import create_app  # noqa: F401
from backend.app.models.user import User, UserCredentials
from backend.app.db import db


def test_always_true():
    assert True


def test_user_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="",
        permissions_id=1
    )

    with app.app_context():
        db.session.add(user)
        db.session.commit()

        assert user.id is not None
        assert user.name == "John"


def test_user_credentials_insert(app):  # noqa: F811
    user = User(
        id=None,
        name="John",
        surname="Doe",
        phone="1234567890",
        email="example@example.com",
        permissions_id=1
    )

    user_credentials = UserCredentials(
        id=None,
        hashed_password="hashed_password",
        user=user
    )

    with app.app_context():
        db.session.add(user)
        db.session.add(user_credentials)
        db.session.commit()

        assert user_credentials.id is not None
        assert user_credentials.user_id == user.id
        assert user_credentials.user.name == "John"