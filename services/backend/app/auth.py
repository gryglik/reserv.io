from flask import Blueprint, request, session
from werkzeug.security import check_password_hash, generate_password_hash

from .db import db
from .models.user import User, UserCredentials

bp = Blueprint("auth", __name__, url_prefix="/auth")


@bp.route("/login", methods=["POST"])
def login():
    request_data = request.get_json()
    email = request_data.get("email")
    password = request_data.get("password")

    if not email or not password:
        return "Missing username or password", 400

    user = db.session.query(User).filter_by(email=email).one_or_none()

    if user is None:
        return "Invalid username or password", 401

    if check_password_hash(user.user_credentials.hashed_password, password):
        session["user_id"] = user.id
        session.permanent = True
        return "Login successful", 200
    else:
        return "Invalid username or password", 401


@bp.route("/logout", methods=["POST"])
def logout():
    session.pop("user_id", None)
    return "Logout successful", 200


@bp.route("/register", methods=["POST"])
def register():
    request_data = request.get_json()

    name = request_data.get("name")
    surname = request_data.get("surname")
    phone = request_data.get("phone")
    email = request_data.get("email")
    password = request_data.get("password")

    if not name or not surname or not email or not password:
        return "Missing required fields", 400

    if db.session.query(User).filter_by(email=email).one_or_none() is not None:
        return "User already exists", 400

    user = User(
        id=None,
        name=name,
        surname=surname,
        phone=phone,
        email=email,
    )

    user_credentials = UserCredentials(
        id=None,
        hashed_password=generate_password_hash(password),
        user=user,
    )

    db.session.add(user)
    db.session.add(user_credentials)
    db.session.commit()

    return "User registered successfully", 201
