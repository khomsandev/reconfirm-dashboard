from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers.dashboard import router as dashboard_router

app = FastAPI(
    title="Reconfirm Dashboard API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    dashboard_router,
    prefix="/api"
)


@app.get("/")
def home():
    return {
        "application": "Reconfirm Dashboard API",
        "version": "1.0.0",
        "status": "Running"
    }