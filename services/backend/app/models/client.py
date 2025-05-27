from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING, Optional

if TYPE_CHECKING:
    from .user import User
    from .address import Address


class Client(db.Model):
    __tablename__ = "client"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    user_id: Mapped[int] = mapped_column(
        ForeignKey("user.id"), nullable=False, unique=True
    )
    user: Mapped["User"] = mapped_column(
        ForeignKey("user.id"), nullable=False, unique=True
    )

    address_id: Mapped[int] = mapped_column(
        ForeignKey("address.id"), nullable=False, unique=True
    )
    address: Mapped[Optional["Address"]] = mapped_column(
        ForeignKey("address.id"), nullable=False, unique=True
    )
