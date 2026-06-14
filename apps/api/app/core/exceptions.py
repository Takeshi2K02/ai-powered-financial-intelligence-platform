"""
Custom exception hierarchy for the application.

Raising domain-specific exceptions (rather than generic ones) makes
error handling explicit and testable. FastAPI exception handlers are
registered in the app factory (main.py).
"""

from typing import Any


class AppError(Exception):
    """Base class for all application-level exceptions."""

    status_code: int = 500
    error_code: str = "INTERNAL_ERROR"
    message: str = "An unexpected error occurred."

    def __init__(
        self,
        message: str | None = None,
        error_code: str | None = None,
        detail: Any = None,
    ) -> None:
        self.message = message or self.__class__.message
        self.error_code = error_code or self.__class__.error_code
        self.detail = detail
        super().__init__(self.message)


class NotFoundError(AppError):
    status_code = 404
    error_code = "NOT_FOUND"
    message = "The requested resource was not found."


class ValidationError(AppError):
    status_code = 422
    error_code = "VALIDATION_ERROR"
    message = "Input validation failed."


class UnauthorizedError(AppError):
    status_code = 401
    error_code = "UNAUTHORIZED"
    message = "Authentication is required."


class ForbiddenError(AppError):
    status_code = 403
    error_code = "FORBIDDEN"
    message = "You do not have permission to perform this action."


class ConflictError(AppError):
    status_code = 409
    error_code = "CONFLICT"
    message = "A resource conflict occurred."


class ExternalServiceError(AppError):
    """Raised when a downstream service (Pinecone, Vertex AI, etc.) fails."""

    status_code = 502
    error_code = "EXTERNAL_SERVICE_ERROR"
    message = "An external service is unavailable."
