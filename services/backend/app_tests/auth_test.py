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

    assert response.status_code == 200


def test_register_missing_fields(client):   # noqa: F811
    response = client.post('/auth/register', json={
        "name": "Jane",
        "surname": "Doe",
        "email": "jane@example.com"
        # missing password
    })
    assert response.status_code == 400
    assert b"Missing required fields" in response.data


def test_register_duplicate_email(client):   # noqa: F811
    # First registration
    response = client.post('/auth/register', json={
        "name": "Alice",
        "surname": "Smith",
        "phone": "1112223333",
        "email": "alice@example.com",
        "password": "alicepass"
    })
    assert response.status_code == 201

    # Duplicate registration
    response = client.post('/auth/register', json={
        "name": "Alice",
        "surname": "Smith",
        "phone": "1112223333",
        "email": "alice@example.com",
        "password": "alicepass"
    })
    assert response.status_code == 400
    assert b"User already exists" in response.data


def test_login_missing_fields(client):  # noqa: F811
    response = client.post('/auth/login', json={
        "email": "missing@example.com"
        # missing password
    })
    assert response.status_code == 400
    assert b"Missing username or password" in response.data


def test_login_invalid_user(client):    # noqa: F811
    response = client.post('/auth/login', json={
        "email": "nouser@example.com",
        "password": "wrongpass"
    })
    assert response.status_code == 401
    assert b"Invalid username or password" in response.data


def test_login_wrong_password(client):  # noqa: F811
    # Register user
    client.post('/auth/register', json={
        "name": "Bob",
        "surname": "Brown",
        "phone": "2223334444",
        "email": "bob@example.com",
        "password": "bobspassword"
    })
    # Attempt login with wrong password
    response = client.post('/auth/login', json={
        "email": "bob@example.com",
        "password": "wrongpassword"
    })
    assert response.status_code == 401
    assert b"Invalid username or password" in response.data


def test_logout(client):    # noqa: F811
    # Register and login
    client.post('/auth/register', json={
        "name": "Carol",
        "surname": "White",
        "phone": "3334445555",
        "email": "carol@example.com",
        "password": "carolpass"
    })
    client.post('/auth/login', json={
        "email": "carol@example.com",
        "password": "carolpass"
    })
    # Logout
    response = client.post('/auth/logout')
    assert response.status_code == 200
    assert b"Logout successful" in response.data
