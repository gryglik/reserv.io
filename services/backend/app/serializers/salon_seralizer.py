from flask import url_for


class SalonSerializer:
    @staticmethod
    def serialize(salon):
        return {
            "id": salon.id,
            "image_paths": [
                url_for("photo.get_file", bucket="salon", filename=image.path, _external=True)
                for image in salon.images.images
            ],
            "name": salon.name,
            "phone": salon.phone,
            "type": salon.type,
            "description": salon.description,
            "address": f"{str(salon.address)}",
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
                    "specialist_image_path": url_for(
                        "photo.get_file", bucket="specialist", filename=sp.images.images[0].path, _external=True),
                    "offers": [{"service_id": o.service_id} for o in sp.offers],
                } for sp in salon.personel
            ]
        }
