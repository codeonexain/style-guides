# Repository interface/skeleton for user persistence.
# Implement with your ORM or data store of choice.

from typing import Protocol

from app.schemas.users import UserCreate, UserRead


class UserRepository(Protocol):
    async def create(self, payload: UserCreate) -> UserRead:  # pragma: no cover - interface only
        ...
