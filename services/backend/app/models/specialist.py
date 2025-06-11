from ..db import db
from sqlalchemy.orm import Mapped, mapped_column, relationship
from typing import TYPE_CHECKING, List

if TYPE_CHECKING:
    from .user import User
    from .offer import Offer
    from .images import Images


class Specialist(db.Model):
    __tablename__ = "specialist"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    user_id: Mapped[int] = mapped_column(db.ForeignKey("user.id"), nullable=False, unique=True)
    user: Mapped["User"] = relationship("User")

    salon_id: Mapped[int] = mapped_column(db.ForeignKey("salon.id"), nullable=True)
    salon = relationship("Salon", back_populates="personel")

    images_id: Mapped[int] = mapped_column(db.ForeignKey("images.id"), nullable=False)
    images: Mapped["Images"] = db.relationship("Images", foreign_keys=[images_id])

    offers: Mapped[List["Offer"]] = relationship("Offer", back_populates="specialist", cascade="all, delete-orphan")

    def json(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "salon_id": self.salon_id,
            "images_id": self.images_id,
            "offers": [offer.service.json() for offer in self.offers],
        }
