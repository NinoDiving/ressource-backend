from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.db.database import Base
from app.models.user import User
from app.models.message import Message


class Conversation(Base):
  __tablename__ = "conversations"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)

  user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
  message_id = Column(Integer, ForeignKey("messages.id"), nullable=False)

  user = relationship(User)
  message = relationship(Message)