from flask import Blueprint, jsonify, url_for, Response
from ..models.service_type import ServiceType

from ..db import db

bp = Blueprint("info", __name__, url_prefix="/info")


@bp.route("/types", methods=["GET"])
def get_service_types():
    types = db.session.query(ServiceType).all()
    return jsonify([
        {
            "name": t.name,
            "image_url": url_for("info.get_image", filename=t.images.images[0].path, _external=True)
        }
        for t in types
    ])