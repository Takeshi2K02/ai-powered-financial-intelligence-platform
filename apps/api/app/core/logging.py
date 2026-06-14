"""
Structured logging configuration using Python's stdlib logging.

Provides a consistent log format across the entire application.
In production, this can be swapped out for a JSON-based structured logger.
"""

import logging
import sys
from typing import Any

from app.core.config import settings


def _build_formatter() -> logging.Formatter:
    """Return a log formatter appropriate for the current environment."""
    if settings.is_production:
        fmt = "%(asctime)s %(levelname)s %(name)s %(message)s"
    else:
        fmt = "%(asctime)s | %(levelname)-8s | %(name)s:%(lineno)d | %(message)s"
    return logging.Formatter(fmt, datefmt="%Y-%m-%dT%H:%M:%S")


def configure_logging() -> None:
    """Bootstrap root logger — call once at application startup."""
    handler = logging.StreamHandler(sys.stdout)
    handler.setFormatter(_build_formatter())

    root = logging.getLogger()
    root.setLevel(getattr(logging, settings.LOG_LEVEL, logging.INFO))
    root.handlers.clear()
    root.addHandler(handler)

    # Silence noisy third-party loggers in production
    if settings.is_production:
        logging.getLogger("uvicorn.access").setLevel(logging.WARNING)


def get_logger(name: str) -> logging.Logger:
    """Return a named logger for use in any module."""
    return logging.getLogger(name)
