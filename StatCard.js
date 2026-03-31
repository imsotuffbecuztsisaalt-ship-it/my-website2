def compute_verdict(stats: dict, raw_group_ids: list, blacklist: list) -> dict:
    reasons = []

    if stats["badges"] < 600:
        reasons.append(f"Only {stats['badges']} badges (need 600+)")
    if stats["friends"] < 70:
        reasons.append(f"Only {stats['friends']} friends (need 70+)")
    if stats["groups"] < 6:
        reasons.append(f"Only {stats['groups']} groups (need 6+)")
    if stats["ageMonths"] < 3:
        reasons.append(f"Account only {stats['ageStr']} old (need 3+ months)")

    bl_ids = {str(b.get("group_id", "")) for b in blacklist}
    found  = [b for b in blacklist if str(b.get("group_id", "")) in raw_group_ids]
    for b in found:
        reasons.append(f'In blacklisted group: "{b.get("group_name", b.get("group_id"))}"')

    return {
        "passed":           len(reasons) == 0,
        "reasons":          reasons,
        "blacklisted_groups": [
            {"id": str(b.get("group_id")), "name": b.get("group_name", "")}
            for b in found
        ],
    }
