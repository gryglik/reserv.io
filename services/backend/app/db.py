import os
from flask_sqlalchemy import SQLAlchemy
from flask import Flask
from sqlalchemy import text
# Create global db
db = SQLAlchemy()


def insert_data_from_sql(app: Flask, path: str):
    if not os.path.isabs(path):
        insert_path = os.path.join(os.path.dirname(__file__), path)
    else:
        insert_path = path

    if os.path.exists(insert_path):
        with open(insert_path, "r", encoding="utf-8") as f:
            sql = f.read()
            with app.app_context():
                for statement in sql.split(";"):
                    stmt = statement.strip()
                    if stmt:
                        db.session.execute(text(stmt))
                db.session.commit()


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

    if app.config.get("DB_INSERT_DATA_PATH", None):
        insert_data_from_sql(app, app.config["DB_INSERT_DATA_PATH"])


def init_app(app: Flask):
    db.init_app(app)
    init_db(app)
