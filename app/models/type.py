from sqlalchemy import Column, Integer, String

from app.db.database import Base


class Type(Base):
  __tablename__ = "types"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)
  name = Column(String, unique=True, index=True, nullable=False)