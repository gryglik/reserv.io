from typing import Optional

from ..db import db

from sqlalchemy.orm import Mapped, mapped_column


class User(db.Model):
    __tablename__ = "user"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column()
    surname: Mapped[str] = mapped_column()
    phone: Mapped[Optional[str]] = mapped_column()
    email: Mapped[str] = mapped_column(unique=True)
    permissions_id: Mapped[Optional[int]] = mapped_column()

    user_credentials: Mapped["UserCredentials"] = db.relationship(
        "UserCredentials", back_populates="user")


class UserCredentials(db.Model):
    __tablename__ = "user_credentials"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    hashed_password: Mapped[str] = mapped_column()
    user_id: Mapped[int] = mapped_column(db.ForeignKey("user.id"))

    user: Mapped[User] = db.relationship(back_populates="user_credentials")
