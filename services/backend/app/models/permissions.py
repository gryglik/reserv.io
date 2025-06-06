from ..db import db
from sqlalchemy.orm import Mapped, mapped_column


class Permissions(db.Model):
    __tablename__ = "permissions"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    salon_managment: Mapped[bool] = mapped_column("salon_management")
    availability_management: Mapped[bool] = mapped_column("availability_management")
    booking: Mapped[bool] = mapped_column("booking")
    searching: Mapped[bool] = mapped_column("searching")
