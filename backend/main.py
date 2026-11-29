"""Vercel-compatible entrypoint for the MailEd FastAPI application."""

from backend.app.main import app

__all__ = ["app"]
