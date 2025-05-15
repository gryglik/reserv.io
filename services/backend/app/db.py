from flask_sqlalchemy import SQLAlchemy
from flask import Flask

# Create global db
db = SQLAlchemy()


def init_db(app: Flask):
    db_drop_create_mode = app.config.get("DB_DROP_CREATE_MODE", False)

    from . import models    # noqa: F401
    if db_drop_create_mode:
        with app.app_context():
            db.drop_all()
            db.create_all()
    else:
        with app.app_context():
            db.reflect()


def init_app(app: Flask):
    db.init_app(app)
    init_db(app)
