from flask import Blueprint, jsonify, url_for, send_from_directory, Response
from ..models.service_type import ServiceType
from ..models.salon import Salon
from ..serializers.salon_seralizer import SalonSerializer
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


@bp.route("/images/<path:filename>", methods=["GET"])
def serve_image(filename):
    return send_from_directory("images", filename)


@bp.route("/salon/<int:id>", methods=["GET"])
def get_salon_info(id):
    salon = db.session.get(Salon, id)

    if salon is None:
        return {"error": "Salon not found"}, 404

    data = SalonSerializer.serialize(salon)

    return Response(json.dumps(data, ensure_ascii=False, indent=2), mimetype='application/json')


@bp.route("/owner/<int:id>/salons", methods=["GET"])
def get_salons_by_owner(id):
    salons = db.session.query(Salon).filter_by(owner_id=id).all()

    if not salons:
        return {"error": "No salons found for this owner"}, 404

    result = []

    for salon in salons:
        data = SalonSerializer.serialize(salon)
        result.append(data)

    return Response(json.dumps(result, ensure_ascii=False, indent=2), mimetype='application/json')
