import os
from unittest.mock import Mock

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.db.session import get_session
from app.main import app


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setenv("POSTGRES_PASSWORD", os.urandom(16).hex())
    with TestClient(app) as test_client:
        yield test_client
    app.dependency_overrides.clear()


def test_liveness_and_openapi(client):
    assert client.get("/api/v1/health").json() == {"status": "ok"}
    assert "/api/v1/ready" in client.get("/openapi.json").json()["paths"]


def test_failure_is_sanitized(client):
    session = Mock()
    session.execute.side_effect = OperationalError(None, None, Exception("private"))
    app.dependency_overrides[get_session] = lambda: session
    response = client.get("/api/v1/ready")
    assert response.status_code == 503
    assert response.json() == {"status": "unavailable"}


@pytest.mark.skipif(
    os.getenv("TEST_POSTGRES") != "1", reason="requires migrated test database"
)
def test_postgres():
    with TestClient(app) as client:
        assert client.get("/api/v1/ready").status_code == 200
        with app.state.engine.connect() as connection:
            assert (
                connection.exec_driver_sql(
                    "select version_num from alembic_version"
                ).scalar_one()
                == "0001"
            )
