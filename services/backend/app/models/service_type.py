from typing import Optional
from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text


class ServiceType(db.Model):
    __tablename__ = "service_type"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(Text, nullable=False)
    image_path: Mapped[str] = mapped_column(Text, nullable=True)