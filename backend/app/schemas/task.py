from pydantic import BaseModel
from datetime import date
from typing import List, Optional


class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    tags: List[str]
    deadline: Optional[date] = None


class TaskCreate(TaskBase):
    pass


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    tags: Optional[List[str]] = None
    deadline: Optional[date] = None
    status: Optional[str] = None


class TaskOut(TaskBase):
    id: int
    status: str

    class Config:
        from_attributes = True
