from ..storage import get_object, storage
from flask import Blueprint, Response

bp = Blueprint("photo", __name__, url_prefix="/photo")


@bp.route("/<bucket>/<filename>", methods=["GET"])
def get_file(bucket, filename):
    try:
        image_data = get_object(storage, bucket, filename)

        return Response(image_data, mimetype="image/jpeg")
    except Exception as _:
        return "This image doesnt exist", 404
