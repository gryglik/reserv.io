from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text, Numeric


class Address(db.Model):
    __tablename__ = "address"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    street_name: Mapped[str] = mapped_column(Text)
    street_number: Mapped[str] = mapped_column(Text, nullable=False)
    postcode: Mapped[str] = mapped_column(Text, nullable=False)
    city: Mapped[str] = mapped_column(Text, nullable=False)
    country: Mapped[str] = mapped_column(Text, nullable=False)
    latitude: Mapped[float] = mapped_column(Numeric(9, 6), nullable=False)
    longitude: Mapped[float] = mapped_column(Numeric(9, 6), nullable=False)

    def __repr__(self) -> str:
        return (
            f"{self.street_name} {self.street_number} "
            f"{self.postcode} {self.city}"
        )
