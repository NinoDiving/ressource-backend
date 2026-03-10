from sqlalchemy import TIMESTAMP, Column, ForeignKey, Integer, Text, text
from sqlalchemy.orm import relationship

from app.db.database import Base
from app.models.resource import Resource
from app.models.user import User


class Comment(Base):
  __tablename__ = "comments"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)
  content = Column(Text, nullable=False)

  insertion_time = Column(
    TIMESTAMP(timezone=True),
    nullable=False,
    server_default=text("now()"),
  )
  modification_time = Column(
    TIMESTAMP(timezone=True),
    nullable=False,
    server_default=text("now()"),
  )


  user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
  resource_id = Column(Integer, ForeignKey("ressources.id"), nullable=False)

  user = relationship(User)
  resource = relationship(Resource)
