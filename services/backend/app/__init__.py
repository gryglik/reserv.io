import os
from flask import Flask
from flask_talisman import Talisman
from flask_cors import CORS
from . import db
from . import storage
from . import config


def create_app(test_config=None, instance_path=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    Talisman(app, content_security_policy=None)

    # Configure CORS to allow requests from frontend
    CORS(app, 
         resources={r"/*": {"origins": ["http://localhost:8001", "http://localhost:3000"]}},
         supports_credentials=True,
         allow_headers=["Content-Type", "Authorization"],
         methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])
         
    # set instance path if provided

    # CORS(app, origins=["http://localhost:8001", "http://localhost:3000"], supports_credentials=True)    # set instance path if provided
    if instance_path:
        app.instance_path = instance_path

    # default config that should be overriden in config.py
    app.config.from_object(config.Config)

    mode = None
    if test_config is None:
        # load the instance config, if it exists, when not testing
        mode = os.environ.get("SALONIQUE_MODE", "development")
        if mode == "development":
            app.config.from_object(config.DevelopmentConfig)
        elif mode == "production":
            app.config.from_object(config.ProductionConfig)
    else:
        # load the test config if passed in
        app.config.update(test_config)
        mode = app.config.get("SALONIQUE_MODE", "test")

    # ensure the instance folder exists
    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass

    # initialise database
    db.init_app(app)
    storage.init_storage()

    # register blueprints
    from .routes.auth import bp as auth_bp
    from .routes.info import bp as service_bp
    from .routes.route_timeslot import bp as timeslot_bp
    from .routes.route_appointment import bp as appointment_bp
    from .routes.route_photo import bp as photo_bp
    from .routes.route_specialist import bp as specialist_bp
    from .routes.route_user import bp as user_bp
    from .routes.route_salon import bp as salon_bp

    app.register_blueprint(auth_bp)
    app.register_blueprint(service_bp)
    app.register_blueprint(timeslot_bp)
    app.register_blueprint(appointment_bp)
    app.register_blueprint(specialist_bp)
    app.register_blueprint(user_bp)
    app.register_blueprint(salon_bp)
    app.register_blueprint(photo_bp)

    @app.route("/")
    def index():
        return "API is running"

    return app
