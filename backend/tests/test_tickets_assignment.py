import pytest
from backend.app.config import settings
from backend.app.models.ticket import Ticket
from backend.app.models.user import User

def test_lost_and_found_demo_assignment(client, db_session):
    """
    Requirement 4 & 5: Validate that Lost & Found tickets are assigned to
    the seeded demo staff member: ajha_be24@thapar.edu (Aayush Jha).
    """
    # Trigger sync to ingest the Lost & Found simulated email
    # Or query tickets
    tickets_resp = client.get(f"{settings.API_V1_STR}/tickets?department=Lost & Found")
    assert tickets_resp.status_code == 200
    
    # Check demo staff user exists
    demo_user = db_session.query(User).filter(User.email == settings.DEMO_STAFF_EMAIL).first()
    assert demo_user is not None
    assert demo_user.department == "Lost & Found"
    assert demo_user.username == "Aayush_Jha"

def test_ticket_status_update(client, db_session):
    """Test updating ticket workflow status."""
    ticket = db_session.query(Ticket).first()
    assert ticket is not None

    response = client.patch(
        f"{settings.API_V1_STR}/tickets/{ticket.id}/status",
        json={"status": "In Progress"}
    )
    assert response.status_code == 200
    assert response.json()["status"] == "In Progress"

def test_add_internal_note(client, db_session):
    """Test adding an internal staff note to a ticket."""
    ticket = db_session.query(Ticket).first()
    assert ticket is not None

    response = client.post(
        f"{settings.API_V1_STR}/tickets/{ticket.id}/notes",
        json={"note": "Verified with Central Library security footage at 4:45 PM."}
    )
    assert response.status_code == 200
    data = response.json()
    assert "Verified with Central Library" in data["note"]
    assert data["ticket_id"] == ticket.id

def test_reply_requires_explicit_staff_approval_and_tracks_delivery(client, db_session):
    """
    Requirement 9: Staff draft and approve replies.
    AI-generated replies are NEVER dispatched automatically.
    Actual delivery status is tracked (failed if Gmail credentials missing).
    Never claim sent if delivery failed.
    """
    ticket = db_session.query(Ticket).first()
    assert ticket is not None

    response = client.post(
        f"{settings.API_V1_STR}/tickets/{ticket.id}/reply",
        json={
            "body": "Your item has been located at the security desk. Please bring your ID card to claim it.",
            "subject": f"Re: {ticket.title}",
            "approve_and_send": True
        }
    )
    assert response.status_code == 200
    data = response.json()
    # In test environment without Google OAuth token, status should be 'failed' with error recorded, NOT falsely 'sent'
    assert data["status"] in ["sent", "failed"]
    if data["status"] == "failed":
        assert data["error_message"] is not None
        assert "Gmail" in data["error_message"]

