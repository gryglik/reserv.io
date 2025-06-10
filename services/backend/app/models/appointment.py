from ..db import db

from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .client import Client
    from .timeslot import Timeslot
    from .specialist import Specialist
    from .service import Service

    # TODO: after adding review uncomment the code
    # from .review import Review


class Appointment(db.Model):
    __tablename__ = "appointment"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    status: Mapped[str] = mapped_column(nullable=False)  # Lets do "cancelled", "confirmed", "not confirmed"
    deposit_status: Mapped[str] = mapped_column(nullable=False)  # Lets do "paid", "not paid"
    date: Mapped[str] = mapped_column(nullable=False)

    client_id: Mapped[int] = mapped_column(ForeignKey("client.id"), nullable=False)
    client: Mapped["Client"] = relationship("Client")

    specialist_id: Mapped[int] = mapped_column(ForeignKey("specialist.id"), nullable=False)
    specialist: Mapped["Specialist"] = relationship("Specialist")

    service_id: Mapped[int] = mapped_column(ForeignKey("service.id"), nullable=False)
    service: Mapped["Service"] = relationship("Service")

    timeslot_id: Mapped[int] = mapped_column(ForeignKey("timeslot.id"), nullable=False)
    timeslot: Mapped["Timeslot"] = relationship("Timeslot")

    # TODO: after adding review uncomment the code
    # review_id: Mapped[Optional[int]] = mapped_column(ForeignKey("review.id"), unique=True, nullable=True)
    # review: Mapped[Optional["Review"]] = relationship("Review", back_populates="appointment")

    def json(self):
        return {
            "id": self.id,
            "status": self.status,
            "deposit_status": self.deposit_status,
            "date": self.date,
            "client_id": self.client_id,
            "specialist_id": self.specialist_id,
            "service_id": self.service_id,
            "timeslot_id": self.timeslot_id,
        }
