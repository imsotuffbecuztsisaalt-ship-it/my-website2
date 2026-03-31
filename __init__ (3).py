from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from motor.motor_asyncio import AsyncIOMotorClient
import os

from routes.roblox   import router as roblox_router
from routes.blacklist import router as blacklist_router
from routes.submissions import router as submissions_router
from services.blacklist_seed import seed_blacklist

# ── DB setup ──────────────────────────────────────────────────
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
DB_NAME   = os.environ.get("DB_NAME", "bgcrblx")

@asynccontextmanager
async def lifespan(app: FastAPI):
    app.mongodb_client = AsyncIOMotorClient(MONGO_URL)
    app.db             = app.mongodb_client[DB_NAME]
    await seed_blacklist(app.db)
    yield
    app.mongodb_client.close()

# ── App ───────────────────────────────────────────────────────
app = FastAPI(title="BGCRBLX API", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(roblox_router,       prefix="/api")
app.include_router(blacklist_router,    prefix="/api")
app.include_router(submissions_router,  prefix="/api")

@app.get("/api/health")
async def health():
    return {"status": "ok"}
