import pytest
from backend.app.config import settings

def test_demo_account_login_success(client):
    """Verify login with the seeded demo account credentials."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": settings.DEMO_STAFF_INSTITUTE_ID,
            "username": settings.DEMO_STAFF_USERNAME,
            "password": settings.DEMO_STAFF_PASSWORD
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["username"] == settings.DEMO_STAFF_USERNAME
    assert data["user"]["email"] == settings.DEMO_STAFF_EMAIL
    assert data["user"]["department"] == "Lost & Found"
    assert data["user"]["role"] == "staff"

def test_demo_admin_login_success(client):
    """Verify login with the seeded demo administrator account credentials."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": settings.DEMO_ADMIN_INSTITUTE_ID,
            "username": settings.DEMO_ADMIN_USERNAME,
            "password": settings.DEMO_ADMIN_PASSWORD
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["user"]["username"] == settings.DEMO_ADMIN_USERNAME
    assert data["user"]["email"] == settings.DEMO_ADMIN_EMAIL
    assert data["user"]["role"] == "admin"

def test_registered_users_list(client):
    """Verify retrieval of all registered staff/admin records with assigned ticket counts."""
    response = client.get(f"{settings.API_V1_STR}/auth/users")
    assert response.status_code == 200
    users = response.json()
    assert isinstance(users, list)
    assert len(users) >= 2
    roles = [u["role"] for u in users]
    assert "admin" in roles
    assert "staff" in roles

def test_login_invalid_password(client):
    """Verify that incorrect password returns 401 Unauthorized."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": settings.DEMO_STAFF_INSTITUTE_ID,
            "username": settings.DEMO_STAFF_USERNAME,
            "password": "wrong_password_999"
        }
    )
    assert response.status_code == 401
    assert "Invalid Institute ID" in response.json()["detail"]

def test_login_invalid_institute_id(client):
    """Verify that wrong Institute ID is rejected."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/login",
        json={
            "institute_id": "9999",
            "username": settings.DEMO_STAFF_USERNAME,
            "password": settings.DEMO_STAFF_PASSWORD
        }
    )
    assert response.status_code == 401

def test_staff_registration(client):
    """Verify that new staff registration works and does not grant admin privileges."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/register",
        json={
            "institute_id": "0002",
            "institution": "TIET",
            "username": "dr_sharma",
            "password": "securepassword123",
            "full_name": "Dr. Rajesh Sharma",
            "email": "rsharma@thapar.edu",
            "department": "Hostel"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["user"]["username"] == "dr_sharma"
    assert data["user"]["role"] == "staff"  # Not admin!
    assert data["user"]["department"] == "Hostel"

def test_duplicate_registration_prevented(client):
    """Verify that duplicate username/email registration is rejected."""
    response = client.post(
        f"{settings.API_V1_STR}/auth/register",
        json={
            "institute_id": "0001",
            "institution": "TIET",
            "username": settings.DEMO_STAFF_USERNAME,
            "password": "anotherpassword",
            "full_name": "Aayush Duplicate",
            "email": settings.DEMO_STAFF_EMAIL,
            "department": "Lost & Found"
        }
    )
    assert response.status_code == 400
    assert "already exists" in response.json()["detail"]

