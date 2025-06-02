from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text
from typing import List, TYPE_CHECKING
from sqlalchemy.ext.mutable import MutableList
from sqlalchemy.dialects.postgresql import JSON


if TYPE_CHECKING:
    from .owner import Owner
    from .address import Address
    from .service import Service
    from .specialist import Specialist
    from .images import Images


class Salon(db.Model):
    __tablename__ = "salon"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)

    name: Mapped[str] = mapped_column(Text, nullable=False)
    type: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    phone: Mapped[str] = mapped_column(Text, nullable=False)

    images_id: Mapped[int] = mapped_column(db.ForeignKey("images.id"), nullable=False)
    images: Mapped["Images"] = db.relationship("Images", foreign_keys=[images_id])

    owner_id: Mapped[int] = mapped_column(db.ForeignKey("owner.id"))
    owner: Mapped["Owner"] = db.relationship("Owner", back_populates="salons")

    address_id: Mapped[int] = mapped_column(db.ForeignKey("address.id"))
    address: Mapped["Address"] = db.relationship("Address")

    services: Mapped[List["Service"]] = db.relationship("Service", back_populates="salon")

    personel: Mapped[List["Specialist"]] = db.relationship("Specialist", back_populates="salon")
    image_paths: Mapped[List[str]] = mapped_column(
        MutableList.as_mutable(JSON), nullable=True
    )  # TODO: make image path table
