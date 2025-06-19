from ..db import db
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey, Text, Integer

from .service_type import ServiceType


class Service(db.Model):
    __tablename__ = "service"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    cost: Mapped[int] = mapped_column(Integer, nullable=False)
    time: Mapped[str] = mapped_column("time", Text, nullable=False)

    service_type_id: Mapped[int] = mapped_column(ForeignKey("service_type.id"), nullable=False)
    service_type = relationship("ServiceType", back_populates="services")

    salon_id: Mapped[int] = mapped_column(ForeignKey("salon.id"), nullable=False)
    salon = relationship("Salon", back_populates="services")

    # TODO: station

    def json(self):
        return {
            "id": self.id,
            "name": self.name,
            "description": self.description,
            "cost": self.cost,
            "time": self.time,
            "service_type_id": self.service_type_id,
            "salon_id": self.salon_id,
        }

    def serialize(self):
        return {
            "service_id": self.id,
            "name": self.name,
            "description": self.description,
            "cost": self.cost,
            "time": self.time,
            "service_type": self.service_type.name
        }
