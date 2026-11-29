import asyncio
import pytest
from backend.app.config import settings
from backend.app.services.email_processor import process_sync_last_email
from backend.app.database import SessionLocal

@pytest.mark.asyncio
async def test_simultaneous_sync_requests():
    """
    Test scenario: two staff members click 'Sync Last Email' simultaneously.
    Verifies that sync_mutex and transactional atomicity ensure both finish cleanly
    without race conditions, duplicate tickets, or corrupted states.
    """
    db1 = SessionLocal()
    db2 = SessionLocal()
    try:
        # Run two sync operations concurrently
        task1 = asyncio.create_task(process_sync_last_email(db1))
        task2 = asyncio.create_task(process_sync_last_email(db2))
        res1, res2 = await asyncio.gather(task1, task2)

        assert res1["status"] in ["success", "no_new_emails", "duplicate_skipped"]
        assert res2["status"] in ["success", "no_new_emails", "duplicate_skipped"]
        # They must not create duplicate tickets with the same message id
        if res1.get("gmail_message_id") and res2.get("gmail_message_id"):
            assert res1["gmail_message_id"] != res2["gmail_message_id"]
    finally:
        db1.close()
        db2.close()

def test_ticket_not_found_returns_404(client):
    """Verify requesting non-existent ticket returns HTTP 404."""
    resp = client.get(f"{settings.API_V1_STR}/tickets/999999")
    assert resp.status_code == 404

def test_health_check_endpoint(client):
    """Verify health endpoint."""
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json()["status"] == "healthy"

