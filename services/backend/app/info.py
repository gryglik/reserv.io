from flask import Blueprint, jsonify
from .models.service_type import ServiceType
from .db import db

bp = Blueprint("info", __name__, url_prefix="/info")

@bp.route("/types", methods=["GET"])
def get_service_type_names():
    names = db.session.query(ServiceType.name).all()
    return jsonify([name for (name,) in names])
