from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import httpx
import asyncio
from pathlib import Path
from pydantic import BaseModel
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
mongo_client = AsyncIOMotorClient(mongo_url)
db = mongo_client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# --- Models ---
class BlacklistedGroupCreate(BaseModel):
    group_id: int
    group_name: str

class SubmissionCreate(BaseModel):
    name: str = ""
    message: str

# --- Roblox API Config ---
ROBLOX_USERS = "https://users.roblox.com"
ROBLOX_BADGES = "https://badges.roblox.com"
ROBLOX_GROUPS = "https://groups.roblox.com"
ROBLOX_FRIENDS = "https://friends.roblox.com"
ROBLOX_THUMBS = "https://thumbnails.roblox.com"

# Default blacklisted groups (seeded on first startup)
DEFAULT_BLACKLIST = [
    (32720555, "Secret Service United States"),
    (33787873, "Medical Education Department"),
    (32817515, "United State Military Roleplay"),
    (33362912, "[BP] Secret Service (SS)"),
    (32627896, "Moai Regain Power"),
    (4219102, "[CUSA] Military Police"),
    (11716158, "CUSA |-USMC || United States Marine Corps -|"),
    (17032308, "TUBA Military Army"),
    (11258617, "[BA] - British Army"),
    (13771631, "[CUSA] HLS- Homeland Security"),
    (15276441, "[PC] Project CUSA"),
    (7795177, "-|CUSA|- United States Military"),
    (12335633, "|R-MP Provost Wing|"),
    (33471569, "USPD - United States Police Department"),
    (33426131, "CUSA United States military O1+ only"),
    (34203672, "CUSA United States Military [O1] SLT +"),
    (33795048, "[HHD] Household Division"),
    (13132370, "Ben and cam studio"),
    (34298056, "NUSA Military Police"),
    (34291369, "NUSA Military Academy"),
    (32446413, "Secret Foundation Service"),
    (33836415, "CUSA Special Operations Command"),
    (32576120, "TUSA Military Education Department"),
    (33574852, "AUSA United States Army"),
    (33998362, "CUSA Rebels Group"),
    (15482722, "Military Camp Training"),
    (11787318, "Canadian Army"),
    (16451503, "TPAR The Philippine Army Roleplay"),
    (33051054, "T Military Education Department"),
    (33324567, "USMC United States Marine Corps"),
    (34263326, "Police Headquarder"),
    (32806822, "USMF United States Military Force"),
    (7558253, "CUSA United States Air Force"),
    (32363095, "Midnight Mocha Cafe"),
    (33605974, "CUSA United States Military"),
    (15571450, "Military Academy (SVG)"),
    (16595647, "CUSA Cursed Ugly Sand Ache"),
    (10108701, "CUSA Quartermaster Corps"),
    (6904742, "edgy chickens"),
    (372744, "United Stats of America"),
    (12907217, "CUSA United States Military (CN)"),
    (34685983, "CMR United States Military"),
    (7920149, "USM The United States Military"),
    (35357000, "N3mesis"),
    (35003676, "CUSA United States Military (Community)"),
    (2674124, "CUSA United States of America"),
]

# --- Roblox API Helpers ---
async def roblox_request(client: httpx.AsyncClient, method: str, url: str, **kwargs):
    try:
        if method == "GET":
            resp = await client.get(url, **kwargs)
        else:
            resp = await client.post(url, **kwargs)
        resp.raise_for_status()
        return resp.json()
    except httpx.HTTPStatusError as e:
        logger.warning(f"Roblox API error {e.response.status_code}: {url}")
        return None
    except Exception as e:
        logger.warning(f"Roblox API request failed: {url} - {e}")
        return None

async def resolve_username(client: httpx.AsyncClient, username: str):
    data = await roblox_request(
        client, "POST",
        f"{ROBLOX_USERS}/v1/usernames/users",
        json={"usernames": [username], "excludeBannedUsers": False}
    )
    if data and data.get("data"):
        return data["data"][0]
    return None

async def fetch_user_info(client: httpx.AsyncClient, user_id: int):
    return await roblox_request(client, "GET", f"{ROBLOX_USERS}/v1/users/{user_id}")

async def fetch_badges(client: httpx.AsyncClient, user_id: int):
    badges = []
    cursor = ""
    page = 0
    while page < 50:  # Safety limit: 50 pages = 5000 badges max
        params = {"limit": 100, "sortOrder": "Asc"}
        if cursor:
            params["cursor"] = cursor
        data = await roblox_request(
            client, "GET",
            f"{ROBLOX_BADGES}/v1/users/{user_id}/badges",
            params=params
        )
        if not data:
            break
        badges.extend(data.get("data", []))
        cursor = data.get("nextPageCursor")
        if not cursor:
            break
        page += 1
    return badges

async def fetch_groups(client: httpx.AsyncClient, user_id: int):
    data = await roblox_request(client, "GET", f"{ROBLOX_GROUPS}/v1/users/{user_id}/groups/roles")
    if data:
        return data.get("data", [])
    return []

async def fetch_friends_count(client: httpx.AsyncClient, user_id: int):
    data = await roblox_request(client, "GET", f"{ROBLOX_FRIENDS}/v1/users/{user_id}/friends/count")
    if data:
        return data.get("count", 0)
    return 0

async def fetch_avatar(client: httpx.AsyncClient, user_id: int):
    data = await roblox_request(
        client, "GET",
        f"{ROBLOX_THUMBS}/v1/users/avatar-headshot",
        params={"userIds": str(user_id), "size": "420x420", "format": "Png", "isCircular": "false"}
    )
    if data and data.get("data"):
        return data["data"][0].get("imageUrl", "")
    return ""

# --- Main Lookup Endpoint ---
@api_router.get("/roblox/lookup")
async def lookup_user(username: str = Query(..., min_length=1)):
    async with httpx.AsyncClient(timeout=30.0) as client:
        # Step 1: Resolve username
        user_match = await resolve_username(client, username)
        if not user_match:
            raise HTTPException(status_code=404, detail="Roblox user not found")

        user_id = user_match["id"]

        # Step 2: Fetch data concurrently (badges are sequential internally but parallel with others)
        user_info_task = fetch_user_info(client, user_id)
        badges_task = fetch_badges(client, user_id)
        groups_task = fetch_groups(client, user_id)
        friends_task = fetch_friends_count(client, user_id)
        avatar_task = fetch_avatar(client, user_id)

        results = await asyncio.gather(
            user_info_task, badges_task, groups_task, friends_task, avatar_task,
            return_exceptions=True
        )

        user_info = results[0] if not isinstance(results[0], (Exception, type(None))) else {}
        badges = results[1] if not isinstance(results[1], (Exception, type(None))) else []
        groups = results[2] if not isinstance(results[2], (Exception, type(None))) else []
        friends_count = results[3] if not isinstance(results[3], (Exception, type(None))) else 0
        avatar_url = results[4] if not isinstance(results[4], (Exception, type(None))) else ""

        if user_info is None:
            user_info = {}
        if badges is None:
            badges = []
        if groups is None:
            groups = []
        if friends_count is None:
            friends_count = 0
        if avatar_url is None:
            avatar_url = ""

    # Step 3: Check blacklisted groups
    blacklisted_docs = await db.blacklisted_groups.find({}, {"_id": 0}).to_list(1000)
    blacklisted_ids = {doc["group_id"] for doc in blacklisted_docs}

    found_blacklisted = []
    user_groups_list = []
    for g in groups:
        group_info = g.get("group", {})
        gname = group_info.get("name", f"Group {group_info.get('id', '?')}")
        user_groups_list.append(gname)
        if group_info.get("id") in blacklisted_ids:
            found_blacklisted.append(gname)

    # Step 4: Calculate difficult badges (winRate <= 20% = difficulty >= 80%)
    difficult_badges = []
    for badge in badges:
        stats = badge.get("statistics", {})
        win_rate = stats.get("winRatePercentage")
        if win_rate is not None and win_rate <= 20:
            difficult_badges.append({
                "name": badge.get("name", "Unknown"),
                "winRate": round(win_rate, 1),
                "difficulty": round(100 - win_rate, 1)
            })
    difficult_badges.sort(key=lambda x: x["difficulty"], reverse=True)

    # Step 5: Account age
    created = user_info.get("created", "")
    account_age_months = 0
    account_created_str = "Unknown"
    if created:
        try:
            created_dt = datetime.fromisoformat(created.replace("Z", "+00:00"))
            now = datetime.now(timezone.utc)
            diff = now - created_dt
            account_age_months = round(diff.days / 30, 1)
            account_created_str = created_dt.strftime("%B %d, %Y")
        except Exception:
            pass

    # Step 6: Pass/Fail verdict
    badge_count = len(badges)
    group_count = len(groups)
    fail_reasons = []

    if found_blacklisted:
        for name in found_blacklisted:
            fail_reasons.append(f'In blacklisted group: "{name}"')

    if badge_count < 600:
        fail_reasons.append(f"Only {badge_count} badges (requires 600+)")

    if friends_count < 70:
        fail_reasons.append(f"Only {friends_count} friends (requires 70+)")

    if group_count < 6:
        fail_reasons.append(f"Only in {group_count} groups (requires 6+)")

    if account_age_months < 3:
        fail_reasons.append(f"Account is {account_age_months} months old (requires 3+)")

    if user_info.get("isBanned", False):
        fail_reasons.append("Account is banned on Roblox")

    passed = len(fail_reasons) == 0

    return {
        "user": {
            "id": user_id,
            "username": user_info.get("name", username),
            "displayName": user_info.get("displayName", ""),
            "created": account_created_str,
            "avatarUrl": avatar_url,
            "isBanned": user_info.get("isBanned", False)
        },
        "stats": {
            "badges": badge_count,
            "difficultBadges": len(difficult_badges),
            "difficultBadgesList": difficult_badges[:25],
            "groups": group_count,
            "groupsList": user_groups_list[:50],
            "blacklistedGroups": found_blacklisted,
            "friends": friends_count,
            "accountCreated": account_created_str,
            "accountAgeMonths": account_age_months
        },
        "verdict": {
            "passed": passed,
            "reasons": fail_reasons
        }
    }

# --- Blacklist CRUD ---
@api_router.get("/blacklist")
async def get_blacklist():
    groups = await db.blacklisted_groups.find({}, {"_id": 0}).to_list(1000)
    return groups

@api_router.post("/blacklist")
async def add_to_blacklist(body: BlacklistedGroupCreate):
    existing = await db.blacklisted_groups.find_one({"group_id": body.group_id}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Group already blacklisted")
    doc = {
        "id": str(uuid.uuid4()),
        "group_id": body.group_id,
        "group_name": body.group_name,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.blacklisted_groups.insert_one(doc)
    return {k: v for k, v in doc.items() if k != "_id"}

@api_router.delete("/blacklist/{group_id}")
async def remove_from_blacklist(group_id: int):
    result = await db.blacklisted_groups.delete_one({"group_id": group_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Group not found in blacklist")
    return {"message": "Removed"}

# --- Submissions CRUD ---
@api_router.post("/submissions/{sub_type}")
async def create_submission(sub_type: str, body: SubmissionCreate):
    if sub_type not in ("support", "feedback", "suggestions"):
        raise HTTPException(status_code=400, detail="Invalid submission type")
    doc = {
        "id": str(uuid.uuid4()),
        "type": sub_type,
        "name": body.name,
        "message": body.message,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.submissions.insert_one(doc)
    return {k: v for k, v in doc.items() if k != "_id"}

@api_router.get("/submissions/{sub_type}")
async def get_submissions(sub_type: str):
    if sub_type not in ("support", "feedback", "suggestions"):
        raise HTTPException(status_code=400, detail="Invalid submission type")
    items = await db.submissions.find({"type": sub_type}, {"_id": 0}).to_list(1000)
    return items

# --- Startup: Seed Blacklist ---
@app.on_event("startup")
async def startup_seed():
    count = await db.blacklisted_groups.count_documents({})
    if count == 0:
        docs = []
        for gid, gname in DEFAULT_BLACKLIST:
            docs.append({
                "id": str(uuid.uuid4()),
                "group_id": gid,
                "group_name": gname,
                "created_at": datetime.now(timezone.utc).isoformat()
            })
        if docs:
            await db.blacklisted_groups.insert_many(docs)
            logger.info(f"Seeded {len(docs)} blacklisted groups")

# --- App Config ---
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    mongo_client.close()
