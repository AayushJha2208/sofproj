import pytest
from backend.app.config import settings

def test_sync_last_email_workflow(client):
    """
    Test clicking 'Sync Last Email' on the backend.
    Fetches the newest eligible email, runs AI classification, creates records,
    and returns ticket details.
    """
    response = client.post(f"{settings.API_V1_STR}/sync/last-email")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ["success", "no_new_emails"]
    if data["status"] == "success":
        assert data["ticket_id"] is not None
        assert data["ticket_number"].startswith("TK-")
        assert data["gmail_message_id"] is not None
        assert data["department"] in settings.DEPARTMENTS + ["Unclassified"]

def test_duplicate_prevention_on_repeated_sync(client):
    """
    Test that repeated sync attempts do not duplicate emails or tickets.
    """
    # First sync
    resp1 = client.post(f"{settings.API_V1_STR}/sync/last-email")
    # Second sync
    resp2 = client.post(f"{settings.API_V1_STR}/sync/last-email")
    
    assert resp1.status_code == 200
    assert resp2.status_code == 200

    data1 = resp1.json()
    data2 = resp2.json()

    # If first sync ingested a message, second sync must either ingest a different message or report no_new_emails / duplicate
    if data1["status"] == "success" and data2["status"] == "success":
        assert data1["gmail_message_id"] != data2["gmail_message_id"]
        assert data1["ticket_id"] != data2["ticket_id"]

def test_sync_status_endpoint(client):
    """Verify sync status returns last sync details."""
    response = client.get(f"{settings.API_V1_STR}/sync/status")
    assert response.status_code == 200
    data = response.json()
    assert "last_sync_status" in data
    assert "total_emails_synced" in data
    assert "total_tickets_created" in data

def test_staff_sync_forbidden_and_admin_allowed(client):
    """Verify that staff role cannot trigger sync (403), while admin role can (200)."""
    # 1. Login as staff
    staff_login = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": settings.DEMO_STAFF_INSTITUTE_ID,
            "username": settings.DEMO_STAFF_USERNAME,
            "password": settings.DEMO_STAFF_PASSWORD
        }
    ).json()
    staff_token = staff_login["access_token"]

    # Staff attempt should be forbidden
    staff_resp = client.post(
        f"{settings.API_V1_STR}/sync/last-email",
        headers={"Authorization": f"Bearer {staff_token}"}
    )
    assert staff_resp.status_code == 403
    assert "Administrator accounts are authorized" in staff_resp.json()["detail"]

    # 2. Login as admin
    admin_login = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": settings.DEMO_ADMIN_INSTITUTE_ID,
            "username": settings.DEMO_ADMIN_USERNAME,
            "password": settings.DEMO_ADMIN_PASSWORD
        }
    ).json()
    admin_token = admin_login["access_token"]

    # Admin attempt should succeed
    admin_resp = client.post(
        f"{settings.API_V1_STR}/sync/last-email",
        headers={"Authorization": f"Bearer {admin_token}"}
    )
    assert admin_resp.status_code == 200

