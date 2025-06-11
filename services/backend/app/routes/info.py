from flask import Blueprint, jsonify, url_for, Response, redirect, request
from werkzeug.utils import secure_filename
import os
from ..models.service_type import ServiceType
from ..models.salon import Salon
from ..serializers.salon_seralizer import SalonSerializer
import json
import base64
import traceback

from ..db import db
from ..storage import get_object, storage, upload_object, allowed_file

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


@bp.route('/images/<filename>', methods=["GET"])
def get_image(filename):
    try:
        obj = s3.get_object(Bucket='images', Key=filename)
        return Response(obj['Body'].read(), mimetype='image/jpeg')
    except ClientError as e:
        if e.response['Error']['Code'] == 'NoSuchKey':
            return jsonify({"error": f"Image '{filename}' not found"}), 404
        else:
            return jsonify({"error": "Error accessing MinIO"}), 500
    except Exception as e:
        return jsonify({"error": f"Unexpected error: {str(e)}"}), 500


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
@bp.route('/images/<filename>', methods=["GET"])
def get_image(filename):
    obj = s3.get_object(Bucket='images', Key=filename)
    return Response(obj['Body'].read(), mimetype='image/jpeg')
    return jsonify([
        {
            "name": t.name,
            "image_url": url_for("info.get_image", filename=t.images.images[0].path, _external=True)
        }
        for t in types
    ])


@bp.route("/<bucket>/<filename>", methods=["GET"])
def get_file(bucket, filename):
    try:
        image_data = get_object(storage, bucket, filename)

        return Response(image_data, mimetype="image/jpeg")
    except Exception as e:
        return "This image doesnt exist", 404


@bp.route("/upload", methods=["GET", "POST"])
def upload_file():
    if request.method == "POST":
        # check if the post request has the file part
        if "file" not in request.files:
            return redirect(request.url)
        file = request.files["file"]
        # If the user does not select a file, the browser submits an
        # empty file without a filename.
        if file.filename == "":
            return redirect(request.url)
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            size = os.fstat(file.fileno()).st_size
            upload_object(storage, "images", filename, file, size)
            return redirect(request.url)

    return """
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>UPLOAD</title>
        </head>
        <body>
          <h1>Upload File</h1>
          <form method=post enctype=multipart/form-data>
            <input type=file name=file>
            <input type=submit value=Upload>
          </form>
        </body>
        </html>
        """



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
