from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from typing import List, TYPE_CHECKING

if TYPE_CHECKING:
    from .image import Image


class Images(db.Model):
    __tablename__ = "images"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    images: Mapped[List["Image"]] = db.relationship("Image")
