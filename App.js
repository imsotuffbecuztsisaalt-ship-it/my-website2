from fastapi import APIRouter, HTTPException, Request
from services.roblox import fetch_roblox_data
from services.verdict import compute_verdict

router = APIRouter()


@router.get("/roblox/lookup")
async def lookup(username: str, request: Request):
    """
    Fetch full Roblox profile data and compute background-check verdict.
    """
    if not username or not username.strip():
        raise HTTPException(status_code=400, detail="Username is required")

    db = request.app.db

    try:
        data = await fetch_roblox_data(username.strip())
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Roblox API error: {str(e)}")

    # Load current blacklist from DB
    cursor = db.blacklisted_groups.find({})
    blacklist = await cursor.to_list(length=None)

    verdict = compute_verdict(data["stats"], data["raw_group_ids"], blacklist)

    return {
        "user":    data["user"],
        "stats":   {**data["stats"], "blacklistedGroups": verdict["blacklisted_groups"]},
        "verdict": {
            "passed":  verdict["passed"],
            "reasons": verdict["reasons"],
        },
    }
