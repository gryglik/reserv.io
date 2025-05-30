from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .permissions import Permissions  # noqa: F401


class User(db.Model):
    __tablename__ = "user"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(nullable=False)
    surname: Mapped[str] = mapped_column(nullable=False)
    phone: Mapped[str] = mapped_column(unique=True, nullable=True)
    email: Mapped[str] = mapped_column(unique=True, nullable=False)

    permissions_id: Mapped[int] = mapped_column(db.ForeignKey("permissions.id"), nullable=False)
    permissions: Mapped["Permissions"] = db.relationship("Permissions")

    user_credentials: Mapped["UserCredentials"] = db.relationship("UserCredentials", back_populates="user")


class UserCredentials(db.Model):
    __tablename__ = "user_credentials"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    hashed_password: Mapped[str] = mapped_column()

    user_id: Mapped[int] = mapped_column(db.ForeignKey("user.id"))
    user: Mapped[User] = db.relationship(back_populates="user_credentials")
