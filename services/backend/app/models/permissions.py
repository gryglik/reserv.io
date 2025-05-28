from ..db import db
from sqlalchemy.orm import Mapped, mapped_column


class Permissions(db.Model):
    __tablename__ = "permissions"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    search: Mapped[bool] = mapped_column("permissions.search")
    manages_salon: Mapped[bool] = mapped_column("permissions.manages_salon")
    manages_appointments: Mapped[bool] = mapped_column(
        "permissions.manages_appointments")
