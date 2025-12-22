from fastapi import APIRouter, Depends, status

from app.schemas.users import UserCreate, UserRead
from app.services.users import UserService, get_user_service


router = APIRouter()


@router.post("/", response_model=UserRead, status_code=status.HTTP_201_CREATED)
async def create_user(
    payload: UserCreate,
    service: UserService = Depends(get_user_service),
) -> UserRead:
    return await service.create_user(payload)
