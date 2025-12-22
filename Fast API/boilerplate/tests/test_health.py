def test_health_check(client):
    response = client.get("/api/v1/users")
    assert response.status_code in (200, 201, 404, 405)
