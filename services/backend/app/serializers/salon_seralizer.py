from flask import url_for


class SalonSerializer:
    @staticmethod
    def serialize(salon):
        return {
            "id": salon.id,
            "image_paths": [
                url_for("info.serve_image", filename=image.path, _external=True)
                for image in salon.images.images
            ],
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
