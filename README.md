
# Migitio

Migitio is an inbound AI voice assistant built on Sarvam's Samvaad platform.
It answers customer calls in their own language, resolves routine requests
on the call, and hands anything bigger to the human team as a recorded
follow-up.

## What Migitio does

- Answers inbound calls 24/7 on +91 80 6427 8455.
- Answers questions from verified business information only. It never
  invents a price, policy, timing or address.
- Captures bookings and leads: it does not check live availability, so it
  records the request, name and contact number, and the team confirms.
- Records callback requests when a human is needed.
- Is honest about being AI, and never claims to be a person.

## Languages

Migitio supports 11 languages. Calls start in Hindi, and the agent
auto-switches to whichever language the caller speaks, even mid-sentence.

| Language | Code |
|---|---|
| Hindi (default) | hi |
| English | en |
| Bengali | bn |
| Gujarati | gu |
| Kannada | kn |
| Malayalam | ml |
| Marathi | mr |
| Odia | or |
| Punjabi | pa |
| Tamil | ta |
| Telugu | te |

## How a call flows

1. Call connects and Migitio greets the caller.
2. Caller states the reason in their own words; no menu, no checklist first.
3. Migitio paraphrases and confirms the request before acting on it.
4. Routine questions are answered on the call.
5. Bookings, leads and callbacks are captured with name and contact number,
   confirmed back once.
6. Refunds, disputes, safety issues or an unhappy caller go to a human route:
   a callback request with a one-line summary.
7. Every call ends with the caller clear on what happens next.

After the call, the platform classifies the outcome automatically
(resolved, callback_requested, appointment_booked, lead_captured,
information_provided, unresolved) and writes a short summary.

## Architecture

| Component | Value |
|---|---|
| Platform | Sarvam Samvaad (voice agent, v2v) |
| Agent ID | `Conversatio-78c77413-c0af` |
| Live version | 3 |
| Organisation | `01a2a73d-30cb-7ad4-9274-31a37f8c3219` |
| Workspace | `01a2a73d-30d0-78b6-8886-1229a8ed3bb9` |
| Inbound line | +91 80 6427 8455 (connection `0ed057e2-6d-408ce0cf-1f1a`) |
| Deployment | 24/7 inbound |

### Call handling

- Maximum call length: 15 minutes.
- Callers can interrupt Migitio mid-sentence; it stops and responds.
- Voicemail detection is on.
- Silence handling: a check-in at 7 seconds, a reassurance at 15, and a
  graceful end at 30.

### Variables

| Name | Type | Role |
|---|---|---|
| `user_name` | string | Call-start input, caller's name when known |
| `call_summary` | string | Output, 1-2 line summary written after the call |
| `call_outcome` | enum | Output, how the call ended, for reporting |

## Triggering calls from code

The agent runs on the platform; this repo drives it. Any client that can
call the outbound API can trigger a call from +91 80 6427 8455.

Prerequisite: an API key from the Sarvam console, exported as
`SARVAM_API_KEY`.

`migitio_call.py` in this repo places one call:

```bash
python migitio_call.py +919876543210 "Priya"
```

The endpoint is
`POST https://apps.sarvam.ai/api/outbounds/v1/orgs/{org}/workspaces/{workspace}/outbounds`
with `app_config` (agent id, version 3, connection) and `user_config`
(destination number). Optional `agent_variables.user_name` personalises the
call.

## Repository layout

```
migitio/
├── README.md          This file
├── migitio_call.py    Outbound call trigger script
└── .gitignore         Keep API keys out of the repo
```

## Operations

- **Analytics**: call outcomes, connectivity and transcripts are visible in
  the Samvaad console under the agent's analytics.
- **Editing the agent**: conversation rules, languages, voice and call
  handling are edited in the console; changes are committed as a new
  version, and the deployment is pointed at it.
- **Do-not-call**: numbers on the workspace DND list are never dialled by
  any campaign from this agent.
```
