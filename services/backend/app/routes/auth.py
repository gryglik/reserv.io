from flask import Blueprint, request, session
from werkzeug.security import check_password_hash, generate_password_hash

from ..db import db
from ..models.user import User, UserCredentials
from ..models.owner import Owner
from ..models.specialist import Specialist
from ..models.client import Client
from ..models.images import Images

bp = Blueprint("auth", __name__, url_prefix="/auth")


@bp.route("/login/<choice>", methods=["POST"])
def login(choice):
    request_data = request.get_json()
    email = request_data.get("email")
    password = request_data.get("password")

    if choice not in {"owner", "specialist", "client"}:
        return "Missing type of user or incorrect one", 400

    if not email or not password:
        return "Missing username or password", 400

    user = db.session.query(User).filter_by(email=email).one_or_none()

    if user is None:
        return "Invalid username or password", 401

    if choice != get_user_role(user):
        return f"This user account is not a {choice}", 401

    if check_password_hash(user.user_credentials.hashed_password, password):
        session.permanent = True
        session["user_id"] = user.id
        return "Login successful", 200
    else:
        return "Invalid username or password", 401


@bp.route("/register/<choice>", methods=["POST"])
def register(choice):
    request_data = request.get_json()

    if choice not in {"owner", "specialist", "client"}:
        return "Missing type of user or incorrect one", 400

    name = request_data.get("name")
    surname = request_data.get("surname")
    phone = request_data.get("phone")
    email = request_data.get("email")
    password = request_data.get("password")

    if not name or not surname or not email or not password:
        return "Missing required fields", 400

    if (
        db.session.query(User).filter(
            (User.email == email) | (User.phone == phone)
        ).one_or_none()
        is not None
    ):
        return "User with this email or phone already exists", 400

    user = User(
        id=None,
        name=name,
        surname=surname,
        phone=phone,
        email=email,
        permissions_id=1,  # Assuming default permissions ID is 1
    )

    user_credentials = UserCredentials(
        id=None,
        hashed_password=generate_password_hash(password),
        user=user,
    )

    db.session.add(user)
    db.session.add(user_credentials)

    if choice == "owner":
        owner = Owner(user=user)
        db.session.add(owner)
    elif choice == "specialist":
        folder = Images()
        specialist = Specialist(user=user, images=folder)
        db.session.add(specialist)
    else:
        client = Client(user=user)
        db.session.add(client)
    db.session.commit()

    return "User registered successfully", 201


@bp.route("/logout", methods=["POST"])
def logout():
    user_id = session.get("user_id")

    if not user_id:
        return "Already logged out", 400

    session.pop("user_id", None)
    return "Logged out successfully", 200


@bp.route("/type", methods=["GET"])
def get_type():
    user_id = session.get("user_id")

    if not user_id:
        return "User logged out", 400

    user = db.session.query(User).filter_by(id=user_id).one_or_none()

    if user is None:
        return "User does not exist", 401

    role = get_user_role(user)

    if role is None:
        return "This user account does not have a valid role", 401

    return {"type": role}, 200


def get_user_role(user):
    if db.session.query(Owner).filter_by(user=user).one_or_none() is not None:
        return "owner"
    elif db.session.query(Specialist).filter_by(user=user).one_or_none() is not None:
        return "specialist"
    elif db.session.query(Client).filter_by(user=user).one_or_none() is not None:
        return "client"
    return None
