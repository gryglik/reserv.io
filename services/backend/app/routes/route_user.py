from flask import Blueprint, session

from ..db import db
from ..models.user import User
from ..models import Specialist, Owner, Client

bp = Blueprint("user", __name__, url_prefix="/user")


@bp.route("/details", methods=["GET"])
def get_user_details():
    user_id = session.get("user_id")
    if not user_id:
        return "Unauthorized", 401

    user = db.session.query(User).filter_by(id=user_id).one_or_none()
    if not user:
        return "User not found", 404

    user_details = {
        "name": user.name,
        "surname": user.surname,
        "phone": user.phone,
        "email": user.email,
    }
    return user_details, 200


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
