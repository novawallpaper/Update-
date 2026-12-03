# TAZVIRA AI

TAZVIRA AI is an Android-first AI assistant project. This folder is isolated from the existing repository files.

## Project layout

- `backend/`: Python FastAPI service that securely calls an AI model provider.
- `mobile/`: Expo / React Native Android app.
- `.env.example`: environment-variable template. Never commit real API keys.

## Development status

Initial foundation only. The next step is to connect a model provider, then build and test the Android app.

## Backend setup

1. Install Python 3.11 or newer.
2. Open a terminal in `tazvira-ai/backend`.
3. Run `pip install -r requirements.txt`.
4. Copy `.env.example` to `.env` in the project root and add your provider key.
5. Run `uvicorn main:app --reload`.

The backend must keep provider API keys on the server. Do not put them in the Android app.

## Mobile setup

Use Expo tooling to install dependencies and run the app on an Android phone. See `mobile/README.md`.

## Important

This starter does not yet include a working model key, user accounts, persistent memory, voice, image understanding, or production security. Those will be added and tested in stages. Cloud model usage may have costs.
