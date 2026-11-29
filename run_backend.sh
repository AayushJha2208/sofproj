#!/usr/bin/env bash
# Script to run FastAPI backend server
set -e

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$DIR"

if [ -d ".venv" ]; then
    source .venv/bin/activate
fi

export PYTHONPATH=.
echo "Starting MailEd FastAPI Backend on http://127.0.0.1:8000..."
uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload

