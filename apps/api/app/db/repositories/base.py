"""
Generic base repository pattern.

Provides CRUD scaffolding for all SQLAlchemy ORM models.
Concrete repositories inherit from this class and add domain-specific queries.

Example:
    class UserRepository(BaseRepository[User]):
        async def find_by_email(self, email: str) -> User | None:
            ...
"""

from typing import Any, Generic, TypeVar
from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.db.session import Base

ModelT = TypeVar("ModelT", bound=Base)


class BaseRepository(Generic[ModelT]):
    """Generic repository with standard CRUD operations."""

    model: type[ModelT]

    def __init__(self, session: AsyncSession) -> None:
        self._session = session

    async def get_by_id(self, entity_id: UUID | str) -> ModelT | None:
        """Fetch a single record by primary key."""
        return await self._session.get(self.model, entity_id)

    async def get_all(
        self,
        *,
        offset: int = 0,
        limit: int = 100,
    ) -> list[ModelT]:
        """Fetch a paginated list of records."""
        stmt = select(self.model).offset(offset).limit(limit)
        result = await self._session.execute(stmt)
        return list(result.scalars().all())

    async def create(self, **data: Any) -> ModelT:
        """Create and persist a new record."""
        instance = self.model(**data)
        self._session.add(instance)
        await self._session.flush()
        await self._session.refresh(instance)
        return instance

    async def update(self, instance: ModelT, **data: Any) -> ModelT:
        """Update fields on an existing instance."""
        for key, value in data.items():
            setattr(instance, key, value)
        await self._session.flush()
        await self._session.refresh(instance)
        return instance

    async def delete(self, instance: ModelT) -> None:
        """Delete a record."""
        await self._session.delete(instance)
        await self._session.flush()

    async def count(self) -> int:
        """Return the total count of records."""
        from sqlalchemy import func

        stmt = select(func.count()).select_from(self.model)
        result = await self._session.execute(stmt)
        return result.scalar_one()
