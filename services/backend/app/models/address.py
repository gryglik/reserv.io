from ..db import db
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import Text


class Address(db.Model):
    __tablename__ = "address"

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    street_name: Mapped[str] = mapped_column(Text, nullable=False)
    street_number: Mapped[str] = mapped_column(Text, nullable=False)
    postcode: Mapped[str] = mapped_column(Text, nullable=False)
    city: Mapped[str] = mapped_column(Text, nullable=False)
    country: Mapped[str] = mapped_column(Text, nullable=False)

    def __repr__(self) -> str:
        return (
            f"{self.street_name} {self.street_number}"
            f"{self.postcode} {self.city}"
        )
