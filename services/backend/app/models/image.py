from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text


class Image(db.Model):
    __tablename__ = "image"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    path: Mapped[str] = mapped_column(Text, nullable=True)
    images_id: Mapped[int] = mapped_column(db.ForeignKey("images.id"),  nullable=True)
