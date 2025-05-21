from ..db import db
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .user import User


class Specialist(db.Model):
    __tablename__ = "specialist"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(db.ForeignKey("user.id"), nullable=False, unique=True)
    user: Mapped["User"] = relationship("User")

    salon_id: Mapped[int] = mapped_column(db.ForeignKey("salon.id"), nullable=False)
    salon = relationship("Salon", back_populates="personel")

    # TODO: appointment
    # TODO: availabilty
    # TODO: specialist services
