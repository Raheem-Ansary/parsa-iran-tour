from contextlib import asynccontextmanager

from fastapi import FastAPI

from app.api.health import router
from app.core.config import Settings
from app.db.session import make_engine


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.engine = make_engine(Settings())
    try:
        yield
    finally:
        app.state.engine.dispose()


app = FastAPI(title="Parsa Iran Tours", lifespan=lifespan)
app.include_router(router, prefix="/api/v1")
