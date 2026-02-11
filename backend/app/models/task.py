from sqlalchemy import Column, Integer, String, Date
from app.db.base import Base
from sqlalchemy.dialects.postgresql import ARRAY


class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String)
    status = Column(String, nullable=False)
    tags = Column(ARRAY(String), default=list)
    deadline = Column(Date)
