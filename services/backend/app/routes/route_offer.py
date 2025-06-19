from flask import Blueprint, request, session

from ..db import db
from ..models import Offer, Service, Specialist, Owner, ServiceType, Salon

bp = Blueprint("offer", __name__, url_prefix="/specialist")


# URL
# /offer?specialist_id=<specialist_id>
@bp.route("", methods=["GET"])
def get_specialist_offer():
    specialist_id = request.args.get("specialist_id", type=int)
    if not specialist_id:
        return {"error": "Specialist ID is required"}, 400

    offers = db.session.query(Offer).filter(Offer.specialist_id == specialist_id).all()

    services = {}
    for offer in offers:
        services.append(offer.service.serialize())

    return services, 200


# URL
# /offer?salon_id=<salon_id>
@bp.route("", methods=["GET"])
def get_salon_offer():
    salon_id = request.args.get("salon_id", type=int)
    if not salon_id:
        return {"error": "Salon ID is required"}, 400

    services = db.session.query(Service).filter(Service.salon_id == salon_id).all()
    return [service.serialize() for service in services], 200


# URL
# /offer/add-to-specialst-offer?service_id=<service_id>&specialist_id=<specialist_id>
@bp.route("/add-to-specialist-offer", methods=["POST"])
def add_service_to_specialist_offer():
    service_id = request.args.get("service_id", type=int)

    specialist_id = request.args.get("specialist_id", type=int)
    if not service_id or not specialist_id:
        return {"error": "Service ID and Specialist ID are required"}, 400

    specialist = db.session.query(Specialist).filter(Specialist.id == specialist_id).one_or_none()
    if not specialist:
        return {"error": "Specialist not found"}, 404

    user_id = session.get("user_id")
    owner_id = db.session.query(Owner.id).filter(Owner.user_id == user_id).one_or_none()
    if not owner_id:
        return {"error": "User not registered as owner"}, 404
    owner_id = owner_id[0]

    if specialist.salon.owner_id != owner_id:
        return {"error": "This specialist doesn't belong to your salon"}, 404

    offer = Offer(service_id=service_id, specialist_id=specialist_id)
    db.session.add(offer)
    db.session.commit()

    return {"message": "Service added to specialist's offer successfully"}, 201


# URL
# /offer/service-types
@bp.route("/service-types", methods=["GET"])
def get_service_types():
    service_types = db.session.query(ServiceType).all()
    return [service_type.name for service_type in service_types], 200


# URL /offer/create-service/name=<name>&description=<description>&cost=<cost>&time=<time>&service_type=<service_type>&salon_id=<salon_id>
@bp.route("/create-service", methods=["POST"])
def create_service():
    name = request.json.get("name", type=str)
    description = request.json.get("description", type=str)
    cost = request.json.get("cost", type=float)
    time = request.json.get("time", type=int)
    service_type = request.json.get("service_type", type=str)
    salon_id = request.json.get("salon_id", type=int)

    if not name or not description or not cost or not time or not service_type or not salon_id:
        return {"error": "All fields are required"}, 400

    service_type_obj = db.session.query(ServiceType).filter(ServiceType.name == service_type).one_or_none()
    if not service_type_obj:
        return {"error": "Service type not found"}, 404

    salon = db.session.query(Salon).filter(Salon.id == salon_id).one_or_none()
    if not salon:
        return {"error": "Salon not found"}, 404

    user_id = session.get("user_id")
    owner = db.session.query(Owner).filter(Owner.user_id == user_id).one_or_none()
    if not owner:
        return {"error": "User not registered as owner"}, 404

    if salon.owner_id != owner.id:
        return {"error": "This salon doesn't belong to you"}, 403

    service = Service(name=name, description=description, cost=cost, time=time, service_type_id=service_type_obj.id, salon_id=salon_id)
    db.session.add(service)
    db.session.commit()

    return {"message": "Service created successfully"}, 201
