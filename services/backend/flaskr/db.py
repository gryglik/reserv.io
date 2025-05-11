import click
from flask_sqlalchemy import SQLAlchemy


# Create global db
db = SQLAlchemy()


def init_db():
    pass


@click.command('init-db')
def init_db_command():
    init_db()
    click.echo('Initialized the database.')


def init_app(app):
    db.init_app(app)
    app.cli.add_command(init_db_command)
    with app.app_context():
        db.reflect()
        from . import models    # noqa: F401
