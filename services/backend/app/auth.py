from flask import Blueprint, request
from werkzeug.security import check_password_hash, generate_password_hash

from .db import db
from .models.user import User

bp = Blueprint("auth", __name__, url_prefix="/auth")


@bp.route("/login", methods=["POST"])
def login():
    username = request.form.get("username")
    password = request.form.get("password")

    print(f"Username: {username}, Password: {password}")

    if not username or not password:
        return "Missing username or password", 400

    user = db.session.query(User).filter_by(username=username).one_or_none()

    if user is None:
        return "Invalid username or password", 401

    if check_password_hash(user.password, password):
        return "Login successful", 200
    else:
        return "Invalid username or password", 401


@bp.route("/register", methods=["POST"])
def register():
    username = request.form.get("username")
    password = request.form.get("password")

    if not username or not password:
        return "Missing username or password", 400

    hashed_password = generate_password_hash(password)
    user = User(id=1, username=username, password=hashed_password)

    # if db.session.query(User).filter_by(username=username).one():
    #     return "User already exists", 400

    db.session.add(user)
    db.session.commit()

    return "User registered successfully", 201
