from flask import Blueprint, request, session

from ..db import db
from ..models import Owner, Specialist, Salon, User

bp = Blueprint("specialist", __name__, url_prefix="/specialist")


# URL
# /specialist?salon_id=1
@bp.route("", methods=["GET"])
def get_specialists_for_salon():
    """
    Get all specialists for a specific salon.
    """
    salon_id = request.args.get("salon_id", type=int)
    salon = db.session.query(Salon).filter(Salon.id == salon_id).one_or_none()
    if not salon:
        return {"error": "Invalid salon ID"}, 404

    specialists = db.session.query(Specialist).filter(Specialist.salon_id == salon_id).all()

    return {"specialists": [s.json() for s in specialists]}


# URL
# /specialist/delete?specialist_id=1
@bp.route("/delete", methods=["GET"])
def delete_specialist():
    """
    Delete a specialist by ID as an owner.
    """
    specialist_id = request.args.get("specialist_id", type=int)
    if not specialist_id:
        return {"error": "Specialist ID is required"}, 400

    specialist = db.session.query(Specialist).filter(Specialist.id == specialist_id).one_or_none()
    if not specialist:
        return {"error": "Specialist not found"}, 404

    user_id = session.get("user_id")
    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).one_or_none()
    if not owner_id:
        return {"error": "User not registered as owner"}, 404
    else:
        owner_id = owner_id[0]

    if specialist.salon.owner_id != owner_id:
        return {"error": "This specialist doesn't belong to your salon"}, 404

    db.session.delete(specialist)
    db.session.commit()

    return {"message": "Specialist deleted successfully"}


# URL
# /specialist/add?email=test_email4&salon_id=1&images_id=1
@bp.route("/add", methods=["POST"])
def add_specialist():
    """
    Add a new specialist to a salon.
    """
    specialist_email = request.args.get("email", type=str)
    if not specialist_email:
        return {"error": "Specialist email is required"}, 400
    salon_id = request.args.get("salon_id", type=int)
    if not salon_id:
        return {"error": "Salon ID is required"}, 400
    images_id = request.args.get("images_id", type=int)
    if not images_id:
        return {"error": "Images ID is required"}, 400

    user_id = session.get("user_id")
    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).one_or_none()
    if not owner_id:
        return {"error": "User not registered as owner"}, 404
    else:
        owner_id = owner_id[0]

    salon = db.session.query(Salon).filter(Salon.id == salon_id).one_or_none()
    if not salon:
        return {"error": "Salon with this ID doesn't exist"}, 404
    specialist_user = db.session.query(User).filter(User.email == specialist_email).one_or_none()
    if not specialist_user:
        return {"error": "User with this email doesn't exist"}, 404
    images = db.session.query(Salon).filter(Salon.id == images_id).one_or_none()
    if not images:
        return {"error": "Images with this ID doesn't exist"}, 404

    if salon.owner_id != owner_id:
        return {"error": "This salon doesn't belong to you"}, 404

    specialist = Specialist(
        user_id=specialist_user.id,
        salon_id=salon_id,
        images_id=images_id,
    )
    db.session.add(specialist)
    db.session.commit()

    return {"message": "Specialist added successfully"}, 200
