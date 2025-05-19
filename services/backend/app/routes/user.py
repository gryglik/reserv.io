from flask import Blueprint, session

from ..db import db
from ..models.user import User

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
