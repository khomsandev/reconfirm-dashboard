from datetime import datetime
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db import get_db
from app.services.dashboard_service import get_dashboard

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("")
def dashboard(
    start_date: str | None = None,
    end_date: str | None = None,
    db: Session = Depends(get_db)
):

    s_date = None
    e_date = None

    if start_date:
        s_date = datetime.strptime(
            start_date,
            "%Y-%m-%d"
        ).date()

    if end_date:
        e_date = datetime.strptime(
            end_date,
            "%Y-%m-%d"
        ).date()

    return get_dashboard(
        db,
        s_date,
        e_date
    )