from sqlalchemy import text
from datetime import date, timedelta


def get_dashboard(db, start_date=None, end_date=None):

    if not end_date:
        end_date = date.today() - timedelta(days=1)

    if not start_date:
        start_date = end_date - timedelta(days=29)

    sql = text("""
        WITH dates AS (
        SELECT generate_series(
            CAST(:start_date AS DATE),
            CAST(:end_date AS DATE),
            INTERVAL '1 day'
        )::date AS create_day
    )

        SELECT
            TO_CHAR(
                d.create_day + INTERVAL '543 years',
                'DD/MM/YYYY'
            ) AS create_day,
            COUNT(DISTINCT r.trip_id) AS total,
	        COUNT(DISTINCT CASE WHEN r.status = 'COMPLETED' THEN r.trip_id END) AS completed,
	        COUNT(DISTINCT CASE WHEN r.status = 'PENDING' THEN r.trip_id END) AS pending
        FROM dates d
        LEFT JOIN public.reconfirm_data_it r
            ON CAST(r.create_date AS DATE) = d.create_day
        GROUP BY d.create_day
        ORDER BY d.create_day
    """)

    result = db.execute(
        sql,
        {
            "start_date": start_date,
            "end_date": end_date
        }
    )

    rows = [dict(row._mapping) for row in result]

    summary = {
        "total": 0,
        "completed": 0,
        "pending": 0
    }

    for row in rows:
        summary["total"] += row["total"]
        summary["completed"] += row["completed"]
        summary["pending"] += row["pending"]

    return {
        "summary": summary,
        "table": rows
    }