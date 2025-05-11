from app.db import db

from sqlalchemy.orm import Mapped, mapped_column


class User(db.Model):
    __tablename__ = "user"

    id: Mapped[int] = mapped_column(primary_key=True)
    # name: Mapped[str] = mapped_column(nullable=False)
    # surname: Mapped[str] = mapped_column(nullable=False)
    username: Mapped[str] = mapped_column(unique=True, nullable=False)
    password: Mapped[str] = mapped_column(nullable=False)
