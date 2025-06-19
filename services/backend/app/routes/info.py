from flask import Blueprint, jsonify, url_for, send_from_directory
from ..models.service_type import ServiceType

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
                    "photo.get_file", bucket="servicetype", filename=t.images.images[0].path, _external=True
                )
            }
            for t in types
        ]
    )
