from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text
from typing import List, TYPE_CHECKING


if TYPE_CHECKING:
    from .service import Service
    from .images import Images


class ServiceType(db.Model):
    __tablename__ = "service_type"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(Text, nullable=False)

    images_id: Mapped[int] = mapped_column(db.ForeignKey("images.id"), nullable=False)
    images: Mapped["Images"] = db.relationship("Images", foreign_keys=[images_id])

    services: Mapped[List["Service"]] = db.relationship("Service", back_populates="service_type")
