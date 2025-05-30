from flask import Blueprint, jsonify, url_for, send_from_directory, Response
from ..models.service_type import ServiceType
from ..models.salon import Salon
import json

from ..db import db

bp = Blueprint("info", __name__, url_prefix="/info")


@bp.route("/types", methods=["GET"])
def get_service_types():
    types = db.session.query(ServiceType).all()
    return jsonify([
        {
            "name": t.name,
            "image_url": url_for("info.serve_image", filename=t.images.images[0].path, _external=True)
        }
        for t in types
    ])


@bp.route("/images/<path:filename>")
def serve_image(filename):
    return send_from_directory("images", filename)


@bp.route("/salon/<int:id>")
def get_salon_info(id):
    salon = db.session.get(Salon, id)

    if salon is None:
        return {"error": "Salon not found"}, 404

    data = {
        "id": salon.id,
        "image_paths": [url_for("info.serve_image", filename=image.path, _external=True)
                        for image in salon.images.images],
        "name": salon.name,
        "phone": salon.phone,
        "type": salon.type,
        "address": f"{salon.address.street_name} {salon.address.street_number} {salon.address.postcode} {salon.address.city}",
        "services": [
            {
                "id": s.id,
                "name": s.name,
                "description": s.description,
                "cost": s.cost,
                "time": s.time,
            } for s in salon.services
        ],
        "personel": [
            {
                "id": sp.id,
                "name": sp.user.name,
                "surname": sp.user.surname,
                "offers": [{"service_id": o.service_id} for o in sp.offers],
            } for sp in salon.personel
        ]
    }

    return Response(json.dumps(data, ensure_ascii=False, indent=2), mimetype='application/json')


@bp.route("/owner/<int:owner_id>/salons")
def get_salons_by_owner(owner_id):
    salons = db.session.query(Salon).filter_by(owner_id=owner_id).all()

    if not salons:
        return {"error": "No salons found for this owner"}, 404

    result = []

    for salon in salons:
        data = {
            "id": salon.id,
            "image_paths": [url_for("info.serve_image", filename=image.path, _external=True)
                            for image in salon.images.images],
            "name": salon.name,
            "phone": salon.phone,
            "type": salon.type,
            "address": f"{salon.address.street_name} {salon.address.street_number} {salon.address.postcode} {salon.address.city}",
            "services": [
                {
                    "id": s.id,
                    "name": s.name,
                    "description": s.description,
                    "cost": s.cost,
                    "time": s.time,
                } for s in salon.services
            ],
            "personel": [
                {
                    "id": sp.id,
                    "name": sp.user.name,
                    "surname": sp.user.surname,
                    "offers": [{"service_id": o.service_id} for o in sp.offers],
                } for sp in salon.personel
            ]
        }
        result.append(data)

    return Response(json.dumps(result, ensure_ascii=False, indent=2), mimetype='application/json')
