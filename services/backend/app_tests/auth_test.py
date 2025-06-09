import pytest   # noqa: F401
from .app_test import client, app   # noqa: F401


def test_always_true():
    assert True


def test_login_successful(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 200

    response = client.get("user/type")
    assert response.status_code == 200
    assert response.json == {"type": "client"}

    response = client.get("user/type")
    assert response.status_code == 200
    assert response.json != {"type": "specialist"}


def test_login_successful_with_session(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 200
    assert response.data == b"Login successful"
    assert response.headers.get("Set-Cookie", None) is not None
    assert response.headers["Set-Cookie"].startswith("session=")


def test_login_invalid_password(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "Testpass"
    })

    assert response.status_code == 401
    assert response.data == b"Invalid username or password"
    assert response.headers.get("Set-Cookie", None) is None


def test_login_invalid_email(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test2@emial.com",
        "password": "testpass"
    })

    assert response.status_code == 401
    assert response.data == b"Invalid username or password"


def test_login_missing_fields(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "",
        "password": ""
    })

    assert response.status_code == 400
    assert response.data == b"Missing username or password"


def test_register_successful_owner(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201
    assert response.data == b"User registered successfully"


def test_register_successful_specialist(client):     # noqa: F811
    response = client.post('/auth/register/specialist', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201
    assert response.data == b"User registered successfully"


def test_register_successful_client(client):     # noqa: F811
    response = client.post('/auth/register/client', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass2"
    })

    assert response.status_code == 201
    assert response.data == b"User registered successfully"


def test_register_user_already_exists(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "testuser",
        "surname": "testsurname",
        "phone": "testphone",
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 400
    assert response.data == b"User with this email or phone already exists"


def test_register_phone_already_exists(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "newtestuser",
        "surname": "newtestsurname",
        "phone": "testphone",
        "email": "newtest@email.com",
        "password": "newtestpass"
    })

    assert response.status_code == 400
    assert response.data == b"User with this email or phone already exists"


def test_register_email_already_exists(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "newtestuser",
        "surname": "newtestsurname",
        "phone": "newtestphone",
        "email": "test@email.com",
        "password": "newtestpass"
    })

    assert response.status_code == 400
    assert response.data == b"User with this email or phone already exists"


def test_register_missing_fields(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "",
        "surname": "",
        "phone": "",
        "email": "",
        "password": ""
    })

    assert response.status_code == 400
    assert response.data == b"Missing required fields"


def test_logout_successful(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 200

    response = client.post('/auth/logout')
    assert response.status_code == 200

    response = client.get('user/details')
    assert response.status_code == 401


def test_already_logged_out(client):     # noqa: F811
    response = client.post('/auth/login/client', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 200

    response = client.post('/auth/logout')
    response = client.post('/auth/logout')
    assert response.status_code == 400


def test_login_as_owner_when_client(client):     # noqa: F811
    response = client.post('/auth/login/owner', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 401


def test_login_as_specialist_when_client(client):     # noqa: F811
    response = client.post('/auth/login/specialist', json={
        "email": "test@email.com",
        "password": "testpass"
    })

    assert response.status_code == 401


def test_login_as_specialist(client):     # noqa: F811
    response = client.post('/auth/register/specialist', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201

    response = client.post('/auth/login/specialist', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 200

    response = client.post('/auth/login/client', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 401

    response = client.post('/auth/login/owner', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 401


def test_login_as_owner(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201

    response = client.post('/auth/login/owner', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 200

    response = client.post('/auth/login/client', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 401

    response = client.post('/auth/login/specialist', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 401


def test_specialist_type(client):     # noqa: F811
    response = client.post('/auth/register/specialist', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201

    response = client.post('/auth/login/specialist', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    response = client.get("/user/type")
    assert response.status_code == 200
    assert response.json == {"type": "specialist"}


def test_owner_type(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201

    response = client.post('/auth/login/owner', json={
        "email": "test@email3.com",
        "password": "testpass3"
    })

    response = client.get("/user/type")
    assert response.status_code == 200
    assert response.json == {"type": "owner"}


def test_lack_of_type(client):     # noqa: F811
    response = client.post('/auth/register/owner', json={
        "name": "testuser3",
        "surname": "testsurname3",
        "phone": "testphone3",
        "email": "test@email3.com",
        "password": "testpass3"
    })

    assert response.status_code == 201

    response = client.get("/user/type")
    assert response.status_code == 400
    assert response.data == b"User logged out"
    assert response.json != {"type": "owner"}


def test_lack_of_type_before_login(client):     # noqa: F811
    response = client.get("/user/type")
    assert response.status_code == 400
    assert response.data == b"User logged out"
    assert response.json != {"type": "owner"}
