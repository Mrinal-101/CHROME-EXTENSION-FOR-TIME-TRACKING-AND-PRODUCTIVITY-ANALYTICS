# TimeTracker Pro - Optional Backend

## Note

⚠️ **This backend is completely OPTIONAL!** The Chrome extension and dashboard work perfectly without it using local Chrome storage.

## Purpose

This backend is provided for users who want:
- Cloud storage of tracking data
- Cross-device synchronization
- Advanced analytics
- Data persistence beyond browser storage

## Setup (Optional)

If you want to use the backend:

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. The extension will automatically try to sync with the backend if it's running

## Features

- Simple REST API for time tracking data
- In-memory storage (easily replaceable with MongoDB)
- CORS configured for Chrome extension
- Health check endpoint
- Analytics aggregation

## API Endpoints

- `POST /api/track` - Record time entry
- `GET /api/analytics/:userId` - Get user analytics  
- `GET /api/health` - Health check

## Usage

The Chrome extension will automatically detect if the backend is running on `localhost:3000` and sync data with it. If the backend is not available, the extension continues to work normally using local storage.
