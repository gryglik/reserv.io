from ..db import db
from flask import Blueprint, Response, request, session, jsonify
from ..storage import storage, upload_object, allowed_file, clean_filename
from minio.error import S3Error
from geopy.geocoders import Nominatim
from geopy import distance

from datetime import datetime, timedelta
import json
import os
import sys
from ..models import Salon, Address, Owner, User, Images, Image, Appointment, Specialist, ServiceType, Offer, Availability, Timeslot
from ..serializers.salon_seralizer import SalonSerializer


bp = Blueprint("salon", __name__, url_prefix="/salon")
geo = Nominatim(user_agent="tutorial")


# URL
# /salon?salon_id=<salon_id>
@bp.route("", methods=["GET"])
def get_salon_info():
    id = request.args.get("salon_id", type=int)
    salon = db.session.get(Salon, id)

    if salon is None:
        return {"error": "Salon not found"}, 404

    data = SalonSerializer.serialize(salon)

    return Response(json.dumps(data, ensure_ascii=False, indent=2), mimetype="application/json")


# URL
# /salon/owner
@bp.route("/owner", methods=["GET"])
def get_salons_by_owner():
    user_id = session.get("user_id")
    if not user_id:
        return "User not logged in", 401

    owner = db.session.query(Owner).filter(Owner.user_id == user_id).one_or_none()
    if not owner:
        return "You are not an owner", 403

    salons = db.session.query(Salon).filter_by(owner=owner).all()

    if not salons:
        return {"error": "No salons found for this owner"}, 404

    result = []

    for salon in salons:
        data = SalonSerializer.serialize(salon)
        result.append(data)

    return Response(json.dumps(result, ensure_ascii=False, indent=2), mimetype="application/json")


@bp.route("/top/<int:count>", methods=["GET"])
def get_top_salons(count):
    if count < 1:
        return jsonify({"error": "Count must be at least 1"}), 400
    if count > 5:
        return jsonify({"error": "Count must be lower than 5"}), 400

    salons = db.session.query(Salon).limit(count).all()

    if not salons or len(salons) < count:
        return jsonify({"error": "Not enough salons available"}), 404

    result = [SalonSerializer.serialize(s) for s in salons]

    return jsonify(result)


@bp.route("/type/", methods=["GET"])
def get_salons_by_type():
    type_name = request.args.get("type_name")

    types = db.session.query(ServiceType.name).all()
    type_names = [t.name for t in types]

    if type_name not in type_names:
        return b"This type does not exist", 400

    salons = db.session.query(Salon).all()
    salons_with_counts = []

    for salon in salons:
        count = sum(1 for service in salon.services if service.service_type.name == type_name)
        if count > 0:
            salons_with_counts.append((salon, count))

    salons_with_counts.sort(key=lambda x: x[1], reverse=True)

    result = [SalonSerializer.serialize(salon) for salon, count in salons_with_counts]

    return jsonify(result)


@bp.route("/browser/", methods=["GET"])
def get_salons_browser():
    where = request.args.get("where")
    what = request.args.get("where")
    date = request.args.get("date")

    salons = db.session.query(Salon).all()

    if where is not None:
        salons = get_salon_by_distance(salons, where)

    if date is not None:
        if datetime.now().date() > datetime.strptime(date, "%Y-%m-%d").date():
            return jsonify({"error": "Date cannot be in the past"}), 400
        salons = get_salon_by_date(salons, date)

    # if what is not None:
    #     salons = get_salon_by_content(salons, what)
    result = [SalonSerializer.serialize(salon) for salon in salons]

    return jsonify(result)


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

    address = (
        db.session.query(Address)
        .filter(
            (Address.street_name == street_name)
            & (Address.street_number == street_number)
            & (Address.postcode == postcode)
            & (Address.city == city)
            & (Address.country == country)
        )
        .one_or_none()
    )

    if address is None:
        address = Address(street_name=street_name, street_number=street_number, postcode=postcode, city=city, country=country)
        db.session.add(address)

    if db.session.query(Salon).filter(Salon.address == address).one_or_none() is not None:
        return "Salon already exists at this address", 409

    folder = Images()
    salon = Salon(
        id=None, name=name, images=folder, type=stype, description=description, phone="+48 123 456 789", owner=owner, address=address
    )

    db.session.add(salon)
    db.session.commit()

    return "Salon registered successfully", 201


# URL
# /salon?salon_id=<salon_id>
@bp.route("/upload", methods=["POST"])
def upload_photo_for_salon():
    id = request.args.get("salon_id", type=int)
    salon = db.session.get(Salon, id)

    if salon is None:
        return {"error": "Salon not found"}, 404

    if "file" not in request.files:
        return jsonify({"error": "No file part in request"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "No selected file"}), 400

    if file and allowed_file(file.filename):
        filename = clean_filename(file)
        size = os.fstat(file.fileno()).st_size

        try:
            storage.stat_object("salon", filename)
            return jsonify({"error": "Filename already exists, try again"}), 400
        except S3Error as e:
            if e.code in ("NoSuchKey", "NoSuchObject"):
                pass
            else:
                return jsonify({"error": f"Storage error: {e.code}"}), 500

        upload_object(storage, "salon", filename, file, size)

        image = Image(path=filename)
        salon.images.images.append(image)
        db.session.add(salon)
        db.session.commit()

        return jsonify({"message": "File uploaded successfully", "filename": filename}), 200

    return jsonify({"error": "Invalid file type"}), 400


# URL
# /salon/last-week-incomes?salon_id=<salon_id>
@bp.route("/last-week-incomes", methods=["GET"])
def get_last_week_income():
    salon_id = request.args.get("salon_id", type=int)
    if salon_id is None:
        return {"error": "Salon ID is required"}, 400

    end_date = datetime.now().date()
    start_date = end_date - timedelta(days=6)
    print("Start date:", start_date, flush=True)
    print("End date:", end_date, flush=True)
    print("Salon ID:", salon_id, flush=True)

    appointments = (
        db.session.query(Appointment)
        .join(Specialist, Appointment.specialist_id == Specialist.id)
        .filter(
            Specialist.salon_id == salon_id,
            Appointment.date >= start_date,
            Appointment.date <= end_date,
            Appointment.status != "cancelled",
        )
        .all()
    )

    dates = [(start_date + timedelta(days=i)).isoformat() for i in range(7)]

    incomes = {date: 0 for date in dates}
    for appointment in appointments:
        if type(appointment.date) is not str:
            appointment_date = appointment.date.isoformat()
        else:
            appointment_date = appointment.date

        if appointment_date in dates:
            incomes[appointment_date] += int(appointment.service.cost)

    return incomes, 200


def get_salon_by_distance(salons, where):
    location = geo.geocode(where).raw
    lat = location["lat"]
    lon = location["lon"]

    for salon in salons:
        salon.distance_km = distance.distance((lat, lon), (salon.address.latitude, salon.address.longitude)).km

    salon_sorted = sorted(salons, key=lambda x: x.distance_km)

    return salon_sorted


def get_salon_by_date(salons, date):
    date = datetime.strptime(date, "%Y-%m-%d")

    filtered_salons = []
    for salon in salons:
        everyone_occupied = True

        staff_ids = [staff[0] for staff in (db.session.query(Specialist.id).filter(Specialist.salon_id == salon.id).all())]
        for staff_id in staff_ids:
            booked_timeslot_ids = [
                row[0]
                for row in (
                    db.session.query(Appointment.timeslot_id)
                    .filter(Appointment.specialist_id == staff_id, Appointment.status != "cancelled", Appointment.date == date)
                    .all()
                )
            ]
            open_timeslots = (
                db.session.query(Timeslot)
                .join(Availability, Timeslot.id == Availability.timeslot_id)
                .filter(
                    Availability.specialist_id == staff_id,
                    Timeslot.id.notin_(booked_timeslot_ids),
                )
                .all()
            )
            if open_timeslots is not None and len(open_timeslots) > 0:
                everyone_occupied = False
                break

        if not everyone_occupied:
            filtered_salons.append(salon)

    return filtered_salons
