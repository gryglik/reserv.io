from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text
from typing import List, TYPE_CHECKING

if TYPE_CHECKING:
    from .service import Service


class ServiceType(db.Model):
    __tablename__ = "service_type"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(Text, nullable=False)
    image_path: Mapped[str] = mapped_column(Text, nullable=True)
    services: Mapped[List["Service"]] = db.relationship("Service", back_populates="service_type")
