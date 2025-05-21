from ..db import db
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .user import User
from typing import List, TYPE_CHECKING

if TYPE_CHECKING:
    from .salon import Salon


class Owner(db.Model):
    __tablename__ = "owner"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(db.ForeignKey("user.id"), nullable=False, unique=True)
    user: Mapped["User"] = relationship("User")
    salons: Mapped[List["Salon"]] = relationship("Salon", back_populates="owner")
