from flask import Blueprint, request

from ..db import db, session
from ..models import Owner, Specialist, Salon

bp = Blueprint("specialist", __name__, url_prefix="/specialist")


# URL
# /specialist?salon_id=1
@bp.route("", methods=["GET"])
def get_specialists_for_salon():
    """
    Get all specialists for a specific salon.
    """
    salon_id = request.args.get("salon_id", type=int)
    salon = db.session.query(Salon).filter(Salon.id == salon_id).first()
    if not salon:
        return "Salon ID not provided or found", 404

    user_id = session.get("user_id", type=int)
    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).first()
    if not owner_id:
        return "User not registered as owner", 404

    if salon.owner_id != owner_id:
        return "This salon doesn't belong to you", 404

    specialists = db.session.query(Specialist).filter(Specialist.salon_id == salon_id).all()

    return {"specialists": [s.to_dict() for s in specialists]}


# URL
# /specialist/delete?specialist_id=1
def delete_specialist():
    """
    Delete a specialist by ID as an owner.
    """

    specialist_id = request.args.get("specialist_id", type=int)
    if not specialist_id:
        return "Specialist ID is required", 400

    user_id = session.get("user_id", type=int)
    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).first()
    if not owner_id:
        return "User not registered as owner", 404

    specialist = db.session.query(Specialist).filter(Specialist.id == specialist_id).first()
    if not specialist:
        return "Specialist not found", 404

    if specialist.salon.owner_id != owner_id:
        return "This specialist doesn't belong to your salon", 404

    db.session.delete(specialist)
    db.session.commit()

    return {"message": "Specialist deleted successfully"}


# URL
# /specialist/add?salon_id=1&&image_id=1&&name=John Doe
@bp.route("/add", methods=["POST"])
def add_specialist():
    """
    Add a new specialist to a salon.
    """
    user_id = session.get("user_id", type=int)
    if not user_id:
        return "User not logged in", 401

    salon_id = request.args.get("salon_id", type=int)
    if not salon_id:
        return "Salon ID is required", 400

    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).first()
    if not owner_id:
        return "User not registered as owner", 404

    salon = db.session.query(Salon).filter(Salon.id == salon_id).first()
    if not salon:
        return "Salon ID not provided or found", 404

    if salon.owner_id != owner_id:
        return "This salon doesn't belong to you", 404

    specialist = Specialist(
        name=request.json.get("name"),
        salon_id=salon_id,
        image_id=request.json.get("image_id"),
    )
    db.session.add(specialist)
    db.session.commit()

    return {"message": "Specialist added successfully"}, 201
