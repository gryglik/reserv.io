from flask_sqlalchemy import SQLAlchemy
from flask import Flask
import os
from sqlalchemy import text

# Create global db
db = SQLAlchemy()


def init_db(app: Flask):
    db_drop_create_mode = app.config.get("DB_DROP_CREATE_MODE", False)

    from . import models    # noqa: F401
    if db_drop_create_mode:
        with app.app_context():
            db.drop_all()
            db.create_all()
            run_insert_sql(app)
    else:
        with app.app_context():
            db.reflect()


def run_insert_sql(app: Flask):
    insert_path = os.path.join(app.root_path, "..", "..", "database/insert-data.sql")
    insert_path = os.path.abspath(insert_path)
    if os.path.exists(insert_path):
        with open(insert_path, "r", encoding="utf-8") as f:
            sql = f.read()
            with app.app_context():
                for statement in sql.split(";"):
                    stmt = statement.strip()
                    if stmt:
                        db.session.execute(text(stmt))
                db.session.commit()
        print("[INFO] insert-data.sql został wykonany.")
    else:
        print("[INFO] insert-data.sql nie znaleziony. Pominięto.")


def init_app(app: Flask):
    db.init_app(app)
    init_db(app)
