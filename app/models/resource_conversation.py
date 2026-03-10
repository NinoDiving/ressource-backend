from sqlalchemy import Column, ForeignKey, Integer, String
from sqlalchemy.orm import relationship

from app.db.database import Base
from app.models.resource import Resource
from app.models.conversation import Conversation


class Conversation(Base):
  __tablename__ = "resources_conversations"
  id = Column(Integer, primary_key=True, autoincrement=True, index=True)

  conversation_id = Column(Integer, ForeignKey("conversations.id"), nullable=False)
  resource_id = Column(Integer, ForeignKey("resources.id"), nullable=False)

  conversation = relationship(Conversation)
  resource = relationship(Resource)