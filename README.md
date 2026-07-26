# 🎧 Radio Backend

<p align="center">
  <b>A social audio platform backend built with Node.js and MongoDB</b>
</p>

<p align="center">
  Building a new way to connect through sound.
</p>

---

## 🌌 About Radio

Radio is a social audio platform where sound becomes the main way people express, share, and discover experiences.

Unlike traditional social networks that focus on images and text, Radio is built around audio as a primary form of communication.

Users can share:

- 🎙 Voice content
- 🌧 Ambient and nature sounds
- 🌆 City experiences
- 🎵 Music moments
- 📖 Stories
- 🎮 Gaming sounds

The goal of Radio is to create a space where people don't just share what they see, but what they hear.

---

## 🚀 Project Status

![Status](https://img.shields.io/badge/status-MVP-blue)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-brightgreen)

Radio Backend is currently an MVP implementation containing the core backend infrastructure required for a social audio application.

---

## 🛠 Tech Stack

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer File Upload
- RESTful API Architecture

**Development Tools**

- Git
- Postman
- MongoDB Compass
- npm

---

## ✨ Features

### 🔐 Authentication

- User registration and login
- JWT based authentication
- Protected routes
- Authentication middleware
- Secure user handling

### 🎧 Audio Posts

Users can create audio-based posts with:

- Audio file upload
- Captions
- Categories
- Hashtags
- Optional images
- User information

### 🌊 Feed System

Implemented feed API with:

- Pagination support
- User population
- Organized post retrieval
- Scalable data structure

### 📂 Upload System

Audio upload pipeline with:

- Multipart form-data handling
- File processing
- Audio metadata storage
- Upload management

---

## 🏗 Architecture

Radio follows a modular backend architecture designed for scalability and maintainability.

```
Client
  |
  |
Express API
  |
  |
Controllers
  |
  |
Services
  |
  |
Models
  |
  |
MongoDB
```

The project separates responsibilities between routes, controllers, services, middleware, and database models to keep the system clean and extensible.

---

## 📁 Project Structure

```
radio-backend
│
├── src
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── services
│   ├── validators
│   └── utils
│
├── uploads
├── .env.example
├── package.json
└── app.js
```

---

## 🔌 API Overview

### Authentication

```
POST /api/v1/auth/register
POST /api/v1/auth/login
```

### Posts

```
POST /api/v1/posts
GET /api/v1/posts/feed
```

### Uploads

```
POST /api/v1/uploads/audio
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/IBush-8/radio-backend.git
```

Install dependencies:

```bash
npm install
```

Create environment variables:

```env
PORT=5000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret_key
```

Run development server:

```bash
npm run dev
```

---

## 🛣 Roadmap

### MVP ✅

- Authentication system
- User management
- Audio posts
- File upload system
- Feed API


### Future Development 🚧

- Real-time communication with Socket.IO
- Likes and comments
- Following system
- Notifications
- Cloud storage integration
- Audio waveform generation
- Recommendation engine

---

## 🎯 Vision

Radio is built around a simple idea:

**Sound is not just media. Sound is a way to remember, communicate, and connect.**

---

## 👨‍💻 Developer

**IBush-8**

Building scalable backend systems and digital products with modern technologies.

---

<p align="center">
  Built with Node.js ❤️ MongoDB
</p>
