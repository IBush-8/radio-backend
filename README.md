# Radio Backend

Backend for an audio-first social platform. The idea is simple: let people share moments through sound, not only photos and text.

This repository contains the MVP backend I'm building for that idea.

## What it can do
- Register and log in users
- Protect routes with JWT authentication
- Create audio-based posts with captions and metadata
- Upload audio files and optional images
- Retrieve a paginated feed
- Organize code into routes, controllers, services, models, and validators

The project is still an MVP. Following, likes, comments, notifications, and recommendations are not part of the current implemented scope.

## Stack
- Node.js
- Express 5
- MongoDB + Mongoose
- JWT
- Multer
- express-validator
- Socket.IO is installed; real-time product features are still on the roadmap.

## Run locally

```bash
git clone https://github.com/IBush-8/radio-backend.git
cd radio-backend
npm install
```

Create a `.env` file with `PORT`, `MONGO_URI`, and a strong `JWT_SECRET`. Do not commit real secrets.

Start the server with `npm run dev`. Use `npm start` for a normal start.

## What's next
- Likes and comments
- Following system
- Notifications
- Cloud storage for audio
- Audio waveform generation
- Better test coverage

## About

Built by [IBush-8](https://github.com/IBush-8). I'm building this to get better at backend development while working on an idea I actually find interesting.
