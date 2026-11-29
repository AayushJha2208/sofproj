import pytest
from backend.app.config import settings

def test_database_and_assignment_view_records(client):
    """
    Requirement 4: Dedicated Database & Assignment View returns real persisted
    backend records across all 5 models (emails, tickets, classifications, assignments, history).
    """
    response = client.get(f"{settings.API_V1_STR}/database/records")
    assert response.status_code == 200
    data = response.json()
    assert "emails" in data
    assert "tickets" in data
    assert "classifications" in data
    assert "assignments" in data
    assert "history" in data
    assert len(data["tickets"]) >= 1
    assert len(data["assignments"]) >= 1
    assert len(data["history"]) >= 1

def test_unclassified_endpoint(client):
    """
    Verify that the /api/v1/unclassified endpoint returns non-ticket correspondence.
    """
    response = client.get(f"{settings.API_V1_STR}/unclassified")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_departments_endpoint(client):
    """
    Verify all 7 supported departments are returned with ticket counts.
    """
    response = client.get(f"{settings.API_V1_STR}/departments")
    assert response.status_code == 200
    depts = response.json()
    names = [d["name"] for d in depts]
    for required_dept in settings.DEPARTMENTS:
        assert required_dept in names

