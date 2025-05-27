from typing import Optional

from ..db import db

from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import ForeignKey
from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from .timeslot import Timeslot
    from .specialist import Specialist


class Availability(db.Model):
    __tablename__ = "availability"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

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