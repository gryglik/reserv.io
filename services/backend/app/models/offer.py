from ..db import db
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .service import Service
    from .specialist import Specialist


class Offer(db.Model):
    __tablename__ = "offer"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    specialist_id: Mapped[int] = mapped_column(ForeignKey("specialist.id"), nullable=False)
    specialist: Mapped["Specialist"] = relationship("Specialist", back_populates="offers")

    service_id: Mapped[int] = mapped_column(ForeignKey("service.id"), nullable=False)
    service: Mapped["Service"] = relationship("Service")

    def json(self):
        return {
            "service_name": self.service.name,
            "service_description": self.service.description,
            "service_type": self.service.service_type.name,
            "cost": self.service.cost,
            "time": self.service.time,
        }
