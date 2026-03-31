from fastapi import APIRouter, Request
from pydantic import BaseModel
from typing import Optional
from datetime import datetime, timezone
from bson import ObjectId

router = APIRouter()


class Submission(BaseModel):
    name:    Optional[str] = None
    message: str
    type:    str


def _serialize(doc: dict) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


async def _save(db, collection: str, payload: dict):
    payload["created_at"] = datetime.now(timezone.utc).isoformat()
    result = await db[collection].insert_one(payload)
    payload["_id"] = result.inserted_id
    return _serialize(payload)


@router.post("/submissions/support", status_code=201)
async def submit_support(body: Submission, request: Request):
    return await _save(request.app.db, "submissions", body.dict())


@router.post("/submissions/feedback", status_code=201)
async def submit_feedback(body: Submission, request: Request):
    return await _save(request.app.db, "submissions", body.dict())


@router.post("/submissions/suggestions", status_code=201)
async def submit_suggestions(body: Submission, request: Request):
    return await _save(request.app.db, "submissions", body.dict())


@router.get("/submissions/support")
async def get_support(request: Request):
    cursor = request.app.db.submissions.find({"type": "support"})
    docs   = await cursor.to_list(length=100)
    return [_serialize(d) for d in docs]
