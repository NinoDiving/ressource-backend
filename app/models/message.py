from sqlalchemy import Column, Integer, Text

from app.db.database import Base


class Message(Base):
  __tablename__ = "messages"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)
  message_text = Column(Text, nullable=False)