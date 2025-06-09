from flask import Blueprint, Response, request, session
from ..models.salon import Salon
from ..serializers.salon_seralizer import SalonSerializer
import json
from ..models import Address, Salon, Owner, User, Images
from ..db import db

bp = Blueprint("salon", __name__, url_prefix="/salon")

# URL
# /salon?salon_id=<salon_id>
@bp.route("", methods=["GET"])
def get_salon_info():
    id = request.args.get("salon_id", type=int)
    salon = db.session.get(Salon, id)

    if salon is None:
        return {"error": "Salon not found"}, 404

    data = SalonSerializer.serialize(salon)

    return Response(
        json.dumps(data, ensure_ascii=False, indent=2), mimetype="application/json"
    )

# URL
# /salon/owner?owner_id=<owner_id>
@bp.route("/owner", methods=["GET"])
def get_salons_by_owner():
    owner_id = request.args.get("owner_id", type=int)
    salons = db.session.query(Salon).filter_by(owner_id=owner_id).all()

    if not salons:
        return {"error": "No salons found for this owner"}, 404

    result = []

    for salon in salons:
        data = SalonSerializer.serialize(salon)
        result.append(data)

    return Response(
        json.dumps(result, ensure_ascii=False, indent=2), mimetype="application/json"
    )


@bp.route("/create", methods=["POST"])
def create_salon():
    request_data = request.get_json()
    name = request_data.get("name")
    stype = request_data.get("type")
    description = request_data.get("description")
    street_name = request_data.get("street_name")
    street_number = request_data.get("street_number")
    postcode = request_data.get("postcode")
    city = request_data.get("city")
    country = request_data.get("country")

    user_id = session.get("user_id")
    if user_id is None:
        return "You are not logged in", 401

    if not name or not stype or not description or not street_number or not postcode or not city or not country:
        return "Missing required fields", 400

    user = db.session.query(User).filter(User.id == session["user_id"]).one_or_none()
    if user is None:
        return "Your user is not registered ", 401

    owner = db.session.query(Owner).filter(Owner.user == user).one_or_none()
    if owner is None:
        return "Only owners can create salons", 403

    address = db.session.query(Address).filter(
        (Address.street_name == street_name) &
        (Address.street_number == street_number) &
        (Address.postcode == postcode) &
        (Address.city == city) &
        (Address.country == country)
    ).one_or_none()

    if address is None:
        address = Address(
            street_name=street_name,
            street_number=street_number,
            postcode=postcode,
            city=city,
            country=country
        )
        db.session.add(address)

    if (
        db.session.query(Salon).filter(Salon.address == address).one_or_none()
        is not None
    ):
        return "Salon already exists at this address", 409

    folder = Images()
    salon = Salon(
        id=None,
        name=name,
        images=folder,
        type=type,
        description=description,
        phone="+48 123 456 789",
        owner=owner,
        address=address
    )

    db.session.add(salon)
    db.session.commit()

    return "Salon registered successfully", 201
