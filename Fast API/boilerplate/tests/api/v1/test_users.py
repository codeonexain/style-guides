from http import HTTPStatus


def test_create_user(client):
    payload = {"email": "user@example.com", "password": "secret"}
    response = client.post("/api/v1/users/", json=payload)

    assert response.status_code == HTTPStatus.CREATED
    data = response.json()
    assert data["email"] == payload["email"]
