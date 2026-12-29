from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Response
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.db.session import get_session

router = APIRouter(tags=["health"])


class Status(BaseModel):
    status: Literal["ok", "unavailable"] = "ok"


@router.get("/health")
def health() -> Status:
    return Status()


@router.get("/ready", responses={503: {"model": Status}})
def ready(
    response: Response, session: Annotated[Session, Depends(get_session)]
) -> Status:
    try:
        session.execute(select(1))
    except SQLAlchemyError:
        response.status_code = 503
        return Status(status="unavailable")
    return Status()
