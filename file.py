"""
Migitio outbound caller.

Usage:
  export SARVAM_API_KEY=<your-api-key>
  python migitio_call.py +919876543210 "Priya"
"""

import os
import sys
import requests

API_KEY = os.environ["SARVAM_API_KEY"]
ORG = "01a2a73d-30cb-7ad4-9274-31a37f8c3219"
WORKSPACE = "01a2a73d-30d0-78b6-8886-1229a8ed3bb9"
URL = (
    f"https://apps.sarvam.ai/api/outbounds/v1/orgs/{ORG}/workspaces/{WORKSPACE}/outbounds"
)

APP_CONFIG = {
    "app_id": "Conversatio-78c77413-c0af",
    "app_version": 3,
    "app_type": "agent",
    "connection_config": {
        "connection_id": "0ed057e2-6d-408ce0cf-1f1a",
        "agent_phone_number": "+918064278455",
    },
}


def place_call(to_number: str, user_name: str | None = None) -> dict:
    payload = {
        "app_config": APP_CONFIG,
        "user_config": {"user_phone_number": to_number},
    }
    if user_name:
        payload["app_config"]["agent_variables"] = {"user_name": user_name}

    resp = requests.post(
        URL,
        headers={"Content-Type": "application/json", "X-API-Key": API_KEY},
        json=payload,
        timeout=30,
    )
    resp.raise_for_status()
    return resp.json()


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Usage: python migitio_call.py <to_number> [user_name]")
    to = sys.argv[1]
    name = sys.argv[2] if len(sys.argv) > 2 else None
    print(place_call(to, name))
