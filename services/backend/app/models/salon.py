from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text
from typing import List
from sqlalchemy.ext.mutable import MutableList
from sqlalchemy.dialects.sqlite import JSON


class Salon(db.Model):
    __tablename__ = "salon"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(Text, nullable=False)
    image_paths: Mapped[List[str]] = mapped_column(MutableList.as_mutable(JSON), nullable=True)
    type: Mapped[str] = mapped_column(Text, nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False)
    phone: Mapped[str] = mapped_column(Text, nullable=False)
    #owner_id
    # address_id
    # services
    # personel
