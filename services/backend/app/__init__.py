import os
from flask import Flask
from flask_talisman import Talisman

from . import db
from . import config
from .db import run_insert_sql


def create_app(test_config=None, instance_path=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)
    Talisman(app, content_security_policy=None)

    # set instance path if provided
    if instance_path:
        app.instance_path = instance_path

    # default config that should be overriden in config.py
    app.config.from_object(config.DefaultConfig)

    mode = None
    if test_config is None:
        # load the instance config, if it exists, when not testing
        mode = os.environ.get("SALONIQUE_MODE")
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
    print(mode)
    if mode == "development" and app.config.get("DB_DROP_CREATE_MODE", False):
        run_insert_sql(app)

    # register blueprints
    from .routes.auth import bp as auth_bp
    from .routes.info import bp as service_bp
    app.register_blueprint(auth_bp)
    app.register_blueprint(service_bp)

    # a simple page that says hello
    @app.route('/hello')
    def hello():
        return 'Hello'

    @app.route("/")
    def index():
        return "API is running"

    return app
