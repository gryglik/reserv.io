from typing import Optional

from ..db import db

from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .review import Review
    from .client import Client
    from .timeslot import Timeslot
    from .specialist import Specialist


class Appointment(db.Model):
    __tablename__ = "appointment"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    status: Mapped[str] = mapped_column(nullable=False)
    deposit_status: Mapped[str] = mapped_column(nullable=False)

    review_id: Mapped[Optional[int]] = mapped_column(
        ForeignKey("review.id"), unique=True
    )
    review: Mapped[Optional["Review"]] = mapped_column(
        ForeignKey("review.id"), nullable=True
    )

    client_id: Mapped[int] = mapped_column(ForeignKey("client_id"), nullable=False)
    client: Mapped["Client"] = mapped_column(ForeignKey("client.id"), nullable=False)

    timeslot_id: Mapped[int] = mapped_column(ForeignKey("timeslot.id"), nullable=False)
    timeslot: Mapped["Timeslot"] = mapped_column(
        ForeignKey("timeslot.id"), nullable=False
    )
    
    specialist_id: Mapped[int] = mapped_column(
        ForeignKey("specialist.id"), nullable=False
    )
    specialist: Mapped["Specialist"] = mapped_column(
        ForeignKey("specialist.id"), nullable=False
    )
