
class Config(object):
    DEBUG = False
    TESTING = False
    DB_DROP_CREATE_MODE = False


class ProductionConfig(Config):
    SECRET_KEY = 'production'
    SQLALCHEMY_DATABASE_URI = 'postgresql://admin:admin@salonique-database:5432/BD2-DB'     # noqa: E501


class DevelopmentConfig(Config):
    SECRET_KEY = 'development'
    SQLALCHEMY_DATABASE_URI = "sqlite:///development-database.db"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    DB_DROP_CREATE_MODE = True

    DEBUG = True
    TESTING = True


class DefaultConfig(DevelopmentConfig):
    pass


class TestingConfig(Config):
    SECRET_KEY = 'testing'
    SQLALCHEMY_DATABASE_URI = 'sqlite:///testing-database.db'

    DEBUG = True
    TESTING = True
