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
    return jsonify(
        [
            {
                "name": t.name,
                "image_url": url_for(
                    "info.serve_image", filename=t.images.images[0].path, _external=True
                ),
            }
            for t in types
        ]
    )

@bp.route("/images/<path:filename>", methods=["GET"])
def serve_image(filename):
    return send_from_directory("images", filename)
