from app.schemas.users import UserCreate, UserRead


class UserService:
    async def create_user(self, payload: UserCreate) -> UserRead:
        # TODO: implement real persistence and secure hashing
        return UserRead(id=1, email=payload.email)


def get_user_service() -> UserService:
    return UserService()
