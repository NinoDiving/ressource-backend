from sqlalchemy import Column, ForeignKey, Integer, String, Boolean, Text, TIMESTAMP, text
from sqlalchemy.orm import relationship
from app.db.database import Base
from app.models.category import Category
from app.models.user import User
from app.models.type import Type

class Resource(Base):
  __tablename__ = "resources"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)
  title = Column(String, nullable=False, index=True)
  description = Column(Text, nullable=True)
  content = Column(Text, nullable=False)

  nbr_visualized = Column(Integer, nullable=False, default=0)

  is_suspended = Column(Boolean, nullable=False, default=False)
  is_drafted = Column(Boolean, nullable=False, default=False)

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
  type_id = Column(Integer, ForeignKey("types.id"), nullable=False)
  category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)

  user = relationship(User)
  type = relationship(Type)
  category = relationship(Category)