from typing import Optional

from ..db import db

from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .appointment import Appointment


class Timeslot(db.Model):
    __tablename__ = "timeslot"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    # Not sure if name is neccesary
    # name: Mapped[str] = mapped_column(nullable=False, unique=True)
    
    start_hourtime: Mapped[str] = mapped_column(nullable=False)
    end_hourtime: Mapped[str] = mapped_column(nullable=False)

    # I think there shouldnt be a appointment here, lets reuse one timeslot for different specialists, and apointments in different salons
    # appointment_id: Mapped[Optional[int]] = mapped_column()
    # appointment: Mapped[Optional["Appointment"]] = mapped_column(
    #     ForeignKey("appointment.id"), nullable=True
    # )