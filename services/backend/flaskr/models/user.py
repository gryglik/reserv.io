from flaskr.db import db


class User(db.Model):
    __table__ = db.metadata.tables["user"]
