import json
import os
import re
import smtplib
import uuid
from datetime import datetime, timezone
from email.message import EmailMessage
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(
    title="Riya Vaishnav Portfolio API",
    version="1.0.0",
    description="Backend API for Riya Vaishnav's AI/ML Engineer Portfolio.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SUBMISSIONS_FILE = Path(__file__).parent / "submissions.jsonl"
EMAIL_REGEX = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


class ContactRequest(BaseModel):
    fullName: str = Field(..., min_length=1, max_length=120)
    email: str = Field(..., min_length=3, max_length=254)
    subject: str = Field(..., min_length=1, max_length=200)
    message: str = Field(..., min_length=10, max_length=5000)


def send_smtp_if_configured(payload: ContactRequest) -> bool:
    """Send an email via SMTP when SMTP_* environment variables are configured."""
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_pass = os.getenv("SMTP_PASS")
    recipient = os.getenv("CONTACT_RECIPIENT", "vaishnavriya990@gmail.com")

    if not (smtp_host and smtp_user and smtp_pass):
        return False

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio] {payload.subject}"
    msg["From"] = smtp_user
    msg["To"] = recipient
    msg["Reply-To"] = payload.email
    msg.set_content(
        f"Name: {payload.fullName}\n"
        f"Email: {payload.email}\n\n"
        f"Message:\n{payload.message}\n"
    )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
        server.starttls()
        server.login(smtp_user, smtp_pass)
        server.send_message(msg)
    return True


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "riya-vaishnav-portfolio-api",
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/contact")
def submit_contact(payload: ContactRequest):
    if not EMAIL_REGEX.match(payload.email.strip()):
        raise HTTPException(status_code=422, detail="Invalid email address format.")

    submission_id = str(uuid.uuid4())
    record = {
        "id": submission_id,
        "fullName": payload.fullName.strip(),
        "email": payload.email.strip(),
        "subject": payload.subject.strip(),
        "message": payload.message.strip(),
        "receivedAt": datetime.now(timezone.utc).isoformat(),
    }

    with SUBMISSIONS_FILE.open("a", encoding="utf-8") as fh:
        fh.write(json.dumps(record, ensure_ascii=False) + "\n")

    email_sent = False
    try:
        email_sent = send_smtp_if_configured(payload)
    except Exception as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Saved submission, but SMTP delivery failed: {exc}",
        ) from exc

    return {
        "status": "received",
        "id": submission_id,
        "emailSent": email_sent,
        "message": (
            "Message sent successfully."
            if email_sent
            else "Message received and saved by the backend API."
        ),
    }


DIST_DIR = Path(__file__).resolve().parent.parent / "dist"
if DIST_DIR.is_dir():
    assets_dir = DIST_DIR / "assets"
    if assets_dir.is_dir():
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    def serve_spa(full_path: str):
        candidate = DIST_DIR / full_path
        if full_path and candidate.is_file():
            return FileResponse(candidate)
        return FileResponse(DIST_DIR / "index.html")
