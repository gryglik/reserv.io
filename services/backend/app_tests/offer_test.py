import pytest  # noqa: F401
from .app_test import app, client  # noqa: F401
from backend.app.models import ServiceType, Service, Specialist, Offer, User, Owner, Salon, Address, Image, Images
from backend.app.db import db


def test_owner_insert(app):  # noqa: F811
    u_owner = User(id=None, name="John", surname="Doe", phone="1234567890", email="", permissions_id=1)

    u_specialist = User(id=None, name="Maria", surname="Smert", phone="1234567891", email="maria@wp.pl", permissions_id=1)

    address = Address(street_name="Kwiatowa", street_number="12A", postcode="00-001", city="Warszawa", country="Polska",
                      latitude=50, longitude=50)

    owner = Owner(user=u_owner)

    folder = Images()
    image = Image(path="fryzjer.jpg")
    image2 = Image(path="barber.jpg")
    folder.images.append(image)
    folder.images.append(image2)

    salon = Salon(
        id=None,
        name="Wolę kręcone",
        images=folder,
        type="fryzjer",
        description="Specjalizuję się w strzyżeniu oraz dbaniu o włosy kręcone",
        phone="+48 123 456 789",
        owner=owner,
        address=address,
    )
    service1 = Service(
        id=None,
        name="Strzyżenie damskie Włosy do linii łopatek",
        description="Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost=190,
        time="1g",
        service_type_id=1,
        salon=salon,
    )

    service2 = Service(
        id=None,
        name="Strzyżenie damskie Włosy do linii brody",
        description="Mycie/pielęgnacja dobrana do rodzaju włosów/strzyżenie/stylizacja",
        cost=150,
        time="1g",
        service_type_id=1,
        salon=salon,
    )

    specialist = Specialist(user=u_specialist, salon=salon, images=folder)

    offer = Offer(specialist=specialist, service=service1)

    with app.app_context():
        assert offer.id is None
        db.session.add(u_owner)
        db.session.add(u_specialist)
        db.session.add(address)
        db.session.add(owner)
        db.session.add(salon)
        db.session.add(specialist)
        db.session.add(service1)
        db.session.add(service2)
        db.session.add(offer)

        db.session.commit()

        assert offer.id is not None
        assert offer.specialist.user.name == "Maria"
        assert offer.service.salon.owner.user.name == "John"
        assert offer.service.cost == 190
        assert offer.service == service1
        assert offer.service != service2


class TestGetSpecialistOffer:
    @staticmethod
    def test_get_specialist_offer(app, client):  # noqa: F811
        with app.app_context():
            offers = db.session.query(Offer).filter(Offer.specialist_id == 1).all()

            response = client.get("/offer/for-specialist?specialist_id=1")
            assert response.status_code == 200
            assert response.json == [offer.json() for offer in offers]

    @staticmethod
    def test_get_specialist_offer_no_specialist_id(app, client):  # noqa:
        response = client.get("/offer/for-specialist")
        assert response.status_code == 400
        assert response.json == {"error": "Specialist ID is required"}


class TestGetSalonOffer:
    @staticmethod
    def test_get_salon_offer(app, client):  # noqa: F811
        with app.app_context():
            offers = db.session.query(Offer).join(Specialist).filter(Specialist.salon_id == 1).all()

            response = client.get("/offer/for-salon?salon_id=1")
            assert response.status_code == 200
            assert response.json == [offer.json() for offer in offers]

    @staticmethod
    def test_get_salon_offer_no_salon_id(app, client):  # noqa: F811
        response = client.get("/offer/for-salon")
        assert response.status_code == 400
        assert response.json == {"error": "Salon ID is required"}


class TestAddToSpecialistOffer:
    @staticmethod
    def test_correct(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        response = client.post("/offer/add-to-specialist-offer?service_id=2&specialist_id=1")
        assert response.status_code == 201
        assert response.json == {"message": "Service added to specialist's offer successfully"}

    @staticmethod
    def test_no_service_id(app, client):  # noqa: F811
        response = client.post("/offer/add-to-specialist-offer?specialist_id=1")
        assert response.status_code == 400
        assert response.json == {"error": "Service ID and Specialist ID are required"}

    @staticmethod
    def test_no_specialist_id(app, client):  # noqa: F811
        response = client.post("/offer/add-to-specialist-offer?service_id=1")
        assert response.status_code == 400
        assert response.json == {"error": "Service ID and Specialist ID are required"}

    @staticmethod
    def test_as_not_owner(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 2

        response = client.post("/offer/add-to-specialist-offer?service_id=2&specialist_id=1")
        assert response.status_code == 404
        assert response.json == {"error": "User not registered as owner"}

    @staticmethod
    def test_service_already_in_offer(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        response = client.post("/offer/add-to-specialist-offer?service_id=1&specialist_id=1")
        assert response.status_code == 400
        assert response.json == {"error": "Service already exists in specialist's offer"}


class TestGetServiceTypes:
    @staticmethod
    def test_get_service_types(app, client):  # noqa: F811
        with app.app_context():
            services = db.session.query(ServiceType).all()

            response = client.get("/offer/service-types")
            assert response.status_code == 200
            assert response.json == [service.name for service in services]


class TestCreateService:
    @staticmethod
    def test_create_service(app, client):  # noqa: F811
        with client.session_transaction() as session:
            session["user_id"] = 1

        with app.app_context():
            response = client.post(
                "/offer/create-service",
                json={
                    "name": "Nowa usługa",
                    "description": "Opis nowej usługi",
                    "cost": 100.0,
                    "time": "2h",
                    "service_type": "Fryzjer",
                    "salon_id": 1,
                },
            )

            assert response.status_code == 201
            assert response.json == {"message": "Service created successfully"}
            service = db.session.query(Service).filter(Service.name == "Nowa usługa").one_or_none()
            assert service is not None
