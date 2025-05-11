import os

from flask import Flask
from . import db


def create_app(test_config=None):
    # create and configure the app
    app = Flask(__name__, instance_relative_config=True)

    # default config that should be overriden in config.py or test_config
    app.config.from_mapping(
        SECRET_KEY='dev',
    )

    if test_config is None:
        # load the instance config, if it exists, when not testing
        app.config.from_pyfile('config.py', silent=True)
    else:
        # load the test config if passed in
        app.config.update(test_config)

    # ensure the instance folder exists
    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass

    # initialise database
    db.init_app(app)

    # a simple page that says hello
    @app.route('/hello')
    def hello():
        from .models.user import User
        return f'Hello {db.db.session.query(User).count()} users in database'

    return app
