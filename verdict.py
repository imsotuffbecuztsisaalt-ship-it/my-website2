from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from bson import ObjectId

router = APIRouter()


class BlacklistEntry(BaseModel):
    group_id:   str
    group_name: str


def _serialize(doc: dict) -> dict:
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


@router.get("/blacklist")
async def get_blacklist(request: Request):
    cursor = request.app.db.blacklisted_groups.find({})
    groups = await cursor.to_list(length=None)
    return [_serialize(g) for g in groups]


@router.post("/blacklist", status_code=201)
async def add_to_blacklist(entry: BlacklistEntry, request: Request):
    # Prevent duplicates
    existing = await request.app.db.blacklisted_groups.find_one(
        {"group_id": entry.group_id}
    )
    if existing:
        raise HTTPException(status_code=409, detail="Group already blacklisted")

    doc = entry.dict()
    result = await request.app.db.blacklisted_groups.insert_one(doc)
    doc["_id"] = result.inserted_id
    return _serialize(doc)


@router.delete("/blacklist/{entry_id}", status_code=204)
async def remove_from_blacklist(entry_id: str, request: Request):
    try:
        oid = ObjectId(entry_id)
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid ID")

    result = await request.app.db.blacklisted_groups.delete_one({"_id": oid})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Entry not found")
