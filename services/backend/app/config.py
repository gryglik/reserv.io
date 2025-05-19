
class Config(object):
    SECRET_KEY = 'config'

    SQLALCHEMY_DATABASE_URI = 'sqlite:///:memory:'
    DB_INSERT_DATA_PATH = None
    DB_DROP_CREATE_MODE = False

    SESSION_PERMANENT = True


class ProductionConfig(Config):
    SECRET_KEY = 'production'
    SQLALCHEMY_DATABASE_URI = 'postgresql://admin:admin@salonique-database:5432/BD2-DB'     # noqa: E501

    DEBUG = True


class DevelopmentConfig(Config):
    SECRET_KEY = 'development'

    SQLALCHEMY_DATABASE_URI = "sqlite:///development-database.db"
    DB_INSERT_DATA_PATH = "../../database/02_insert-data.sql"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    DB_DROP_CREATE_MODE = True

    DEBUG = True
