import httpx
import asyncio
from datetime import datetime, timezone
from math import floor

ROBLOX_HEADERS = {
    "Accept":     "application/json",
    "User-Agent": "BGCRBLX/1.0",
}

PROXY = "https://api.allorigins.win/raw?url="


async def _get(client: httpx.AsyncClient, url: str) -> dict:
    resp = await client.get(url, headers=ROBLOX_HEADERS, timeout=15)
    resp.raise_for_status()
    return resp.json()


async def fetch_roblox_data(username: str) -> dict:
    async with httpx.AsyncClient() as client:
        # 1. Resolve username → userId
        search = await _get(
            client,
            f"https://users.roblox.com/v1/users/search?keyword={username}&limit=10",
        )
        match = next(
            (u for u in (search.get("data") or [])
             if u["name"].lower() == username.lower()),
            None,
        )
        if not match:
            raise ValueError(f'User "{username}" not found on Roblox')

        uid = match["id"]

        # 2. Parallel fetch of basic data
        user_info, groups, friends, first_badges = await asyncio.gather(
            _get(client, f"https://users.roblox.com/v1/users/{uid}"),
            _get(client, f"https://groups.roblox.com/v1/users/{uid}/groups/roles"),
            _get(client, f"https://friends.roblox.com/v1/users/{uid}/friends/count"),
            _get(client, f"https://badges.roblox.com/v1/users/{uid}/badges?limit=100&sortOrder=Asc"),
        )

        # 3. Paginate badges (stop at 800)
        badges = list(first_badges.get("data") or [])
        cursor = first_badges.get("nextPageCursor")
        pages  = 1
        while cursor and len(badges) < 800 and pages < 10:
            try:
                more    = await _get(client,
                    f"https://badges.roblox.com/v1/users/{uid}/badges"
                    f"?limit=100&sortOrder=Asc&cursor={cursor}")
                badges += more.get("data") or []
                cursor  = more.get("nextPageCursor")
                pages  += 1
            except Exception:
                break

        # 4. Avatar thumbnail
        avatar = None
        try:
            av_resp = await _get(client,
                f"https://thumbnails.roblox.com/v1/users/avatar-headshot"
                f"?userIds={uid}&size=150x150&format=Png")
            avatar = ((av_resp.get("data") or [{}])[0]).get("imageUrl")
        except Exception:
            pass

    # ── Process badges ───────────────────────────────────────
    difficult = [
        b for b in badges
        if (b.get("statistics", {}).get("winRatePercentage")
            or b.get("winRatePercentage") or 100) <= 20
    ]

    # ── Process groups ───────────────────────────────────────
    group_list    = groups.get("data") or []
    raw_group_ids = [str(g["group"]["id"]) for g in group_list]

    # ── Account age ─────────────────────────────────────────
    created_str = user_info.get("created") or user_info.get("Created") or ""
    try:
        created    = datetime.fromisoformat(created_str.replace("Z", "+00:00"))
    except Exception:
        created    = datetime.now(timezone.utc)

    now         = datetime.now(timezone.utc)
    age_ms      = (now - created).total_seconds() * 1000
    age_months  = floor(age_ms / (1000 * 60 * 60 * 24 * 30.44))
    age_years   = age_months // 12
    age_rem     = age_months % 12
    age_str     = f"{age_years}y {age_rem}m" if age_years > 0 else f"{age_months}mo"
    created_fmt = created.strftime("%b %d, %Y")

    return {
        "user": {
            "username": user_info.get("name", username),
            "id":       str(uid),
            "avatar":   avatar,
        },
        "stats": {
            "badges":          len(badges),
            "difficultBadges": len(difficult),
            "groups":          len(group_list),
            "friends":         friends.get("count", 0),
            "accountCreated":  created_fmt,
            "ageMonths":       age_months,
            "ageStr":          age_str,
        },
        "raw_group_ids": raw_group_ids,
    }
