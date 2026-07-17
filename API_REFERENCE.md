# Radio Backend API Reference

Version: MVP v1.0

---

# Overview

Radio is a mobile-first social platform where AUDIO is the primary content.

Users can:

- Register
- Login
- Upload Audio
- Create Posts
- Tune In (Follow)
- Like Sounds
- Voice Reply
- Save Posts
- Receive Notifications
- Search Users
- Search Sounds

Future versions will include:

- Time Capsule
- Share Links
- Deep Links
- SMS Notifications
- Push Notifications
- Realtime Socket.io

---

# Base URL

Development

```
http://localhost:5000/api/v1
```

---

# Authentication

Protected endpoints require JWT.

Header

```
Authorization: Bearer <access_token>
```

---

# Response Format

## Success

```json
{
    "success": true,
    "message": "Optional message",
    "data": {}
}
```

---

## Error

```json
{
    "success": false,
    "message": "Error message"
}
```

---

# HTTP Status Codes

|Code|Meaning|
|----|-------|
|200|Success|
|201|Created|
|400|Bad Request|
|401|Unauthorized|
|403|Forbidden|
|404|Not Found|
|409|Conflict|
|500|Internal Server Error|

---

# User Object

```json
{
    "_id":"...",
    "username":"amir",
    "displayName":"Amir Mohammad",
    "avatarUrl":"/uploads/avatar/avatar.png",
    "bio":"Building the future with sound.",
    "isVerified":false,
    "createdAt":"...",
    "updatedAt":"..."
}
```

---

# Audio Object

```json
{
    "url":"/uploads/audio/file.mp3",
    "duration":15,
    "size":82452
}
```

---

# Image Object

```json
{
    "url":"/uploads/images/cover.png"
}
```

---

# Post Object

```json
{
    "_id":"...",
    "author":{},
    "audio":{},
    "image":{},
    "caption":"Rain at midnight",
    "hashtags":[
        "rain",
        "night"
    ],
    "category":"Rain",
    "likesCount":24,
    "voiceRepliesCount":8,
    "createdAt":"...",
    "updatedAt":"..."
}
```

---

# Categories

```
Nature
City
Music
Voice
Story
Travel
Animals
Gaming
Relax
Night
Rain
Ocean
Forest
Funny
Motivation
Study
```

---

# Authentication APIs

## Register

POST

```
/auth/register
```

Body

```json
{
    "username":"amir",
    "displayName":"Amir Mohammad",
    "email":"amir@example.com",
    "password":"12345678"
}
```

---

## Login

POST

```
/auth/login
```

Body

```json
{
    "email":"amir@example.com",
    "password":"12345678"
}
```

Response

```json
{
    "success":true,
    "data":{
        "accessToken":"..."
    }
}
```

---

# Upload APIs

## Upload Audio

POST

```
/uploads/audio
```

Content-Type

```
multipart/form-data
```

Field

```
audio
```

Response

```json
{
    "url":"/uploads/audio/file.mp3",
    "duration":13,
    "size":93244
}
```

---

# Upload Flow

Upload Audio

↓

Receive URL

↓

Create Post

or

↓

Create Voice Reply

---

# Profile APIs

Authentication required.

---

## My Profile

GET

```
/users/me
```

Returns current authenticated user.

---

## Update Profile

PATCH

```
/users/me
```

Body

```json
{
    "displayName":"Amir Mohammad",
    "username":"amir",
    "bio":"Building the future with sound.",
    "avatarUrl":"/uploads/avatar/avatar.png"
}
```

Only these fields are editable:

- username
- displayName
- bio
- avatarUrl

---

## User Profile

GET

```
/users/:userId
```

Returns

- avatarUrl
- username
- displayName
- bio
- listenersCount
- listeningCount
- postsCount
- isTunedIn

---

## User Posts

GET

```
/users/:userId/posts?page=1&limit=10
```

Returns paginated posts.
---

# Posts APIs

Authentication required.

---

## Create Post

POST

```
/posts
```

Body

```json
{
  "audio": {
    "url": "/uploads/audio/file.mp3",
    "duration": 12,
    "size": 84562
  },
  "image": {
    "url": "/uploads/images/cover.png"
  },
  "caption": "My first sound.",
  "hashtags": [
    "rain",
    "night"
  ],
  "category": "Rain"
}
```

### Response

```json
{
  "success": true,
  "message": "Post created successfully.",
  "data": {
    "_id": "...",
    "author": {},
    "audio": {},
    "image": {},
    "caption": "My first sound."
  }
}
```

---

## Feed

GET

```
/posts?page=1&limit=10
```

Returns personalized feed.

### Response

```json
{
  "success": true,
  "data": {
    "posts": [],
    "page": 1,
    "limit": 10,
    "totalPosts": 120,
    "totalPages": 12,
    "hasNextPage": true
  }
}
```

Feed should be loaded using Infinite Scroll.

---

## Update Post

PATCH

```
/posts/:postId
```

Only the owner of the post can update it.

### Editable Fields

```json
{
  "caption": "Updated caption",
  "imageUrl": "/uploads/images/new-cover.png"
}
```

### Not Editable

- audio
- author
- likesCount
- voiceRepliesCount
- createdAt

### Response

```json
{
  "success": true,
  "message": "Post updated successfully.",
  "data": {}
}
```

---

## Delete Post

DELETE

```
/posts/:postId
```

Only the owner can delete a post.

Deleting a post automatically removes:

- Likes
- Voice Replies
- Notifications
- Saved Posts
- Post

### Response

```json
{
  "success": true,
  "message": "Post deleted successfully."
}
```

---

# Search APIs

Authentication required.

---

## Search Users

GET

```
/search/users?q=amir&page=1&limit=10
```

### Response

```json
{
  "success": true,
  "data": {
    "users": [],
    "page": 1,
    "limit": 10,
    "totalUsers": 30,
    "totalPages": 3,
    "hasNextPage": true
  }
}
```

---

## Search Posts

GET

```
/search/posts?q=rain&page=1&limit=10
```

### Response

```json
{
  "success": true,
  "data": {
    "posts": [],
    "page": 1,
    "limit": 10,
    "totalPosts": 54,
    "totalPages": 6,
    "hasNextPage": true
  }
}
```

---

# Likes

Authentication required.

---

## Toggle Like

POST

```
/posts/:postId/like
```

If the post is not liked, it will be liked.

If already liked, it will be unliked.

### Response

```json
{
  "success": true,
  "data": {
    "liked": true
  }
}
```

or

```json
{
  "success": true,
  "data": {
    "liked": false
  }
}
```

---

# Saved Posts

Authentication required.

---

## Toggle Save

POST

```
/saved-posts/:postId
```

Acts as a toggle.

### Response

```json
{
  "success": true,
  "data": {
    "saved": true
  }
}
```

or

```json
{
  "success": true,
  "data": {
    "saved": false
  }
}
```

---

## Get Saved Posts

GET

```
/saved-posts?page=1&limit=20
```

### Response

```json
{
  "success": true,
  "data": {
    "savedPosts": [],
    "page": 1,
    "limit": 20,
    "totalSavedPosts": 42,
    "totalPages": 3,
    "hasNextPage": true
  }
}
```

---

# Infinite Scroll Endpoints

The following endpoints support pagination and infinite scrolling:

- Feed
- Search Users
- Search Posts
- User Posts
- Saved Posts
---

# Voice Replies

Authentication required.

Voice Replies are audio replies attached to a post.

---

## Create Voice Reply

POST

```
/posts/:postId/voice-replies
```

### Body

```json
{
  "audio": {
    "url": "/uploads/audio/reply.mp3",
    "duration": 8,
    "size": 54211
  }
}
```

### Response

```json
{
  "success": true,
  "message": "Voice reply created successfully.",
  "data": {
    "_id": "...",
    "post": "...",
    "author": {},
    "audio": {},
    "createdAt": "..."
  }
}
```

---

## Get Voice Replies

GET

```
/posts/:postId/voice-replies?page=1&limit=20
```

### Response

```json
{
  "success": true,
  "data": {
    "voiceReplies": [],
    "page": 1,
    "limit": 20,
    "totalVoiceReplies": 15,
    "totalPages": 1,
    "hasNextPage": false
  }
}
```

---

# Tune In

> **Tune In** is the product name for **Follow**.

Authentication required.

---

## Toggle Tune In

POST

```
/users/:userId/tune-in
```

### Response

```json
{
  "success": true,
  "data": {
    "tunedIn": true
  }
}
```

or

```json
{
  "success": true,
  "data": {
    "tunedIn": false
  }
}
```

---

## Get Listeners

GET

```
/users/:userId/listeners?page=1&limit=20
```

### Response

```json
{
  "success": true,
  "data": {
    "listeners": [],
    "page": 1,
    "limit": 20,
    "totalListeners": 120,
    "totalPages": 6,
    "hasNextPage": true
  }
}
```

---

## Get Listening

GET

```
/users/:userId/listening?page=1&limit=20
```

### Response

```json
{
  "success": true,
  "data": {
    "listening": [],
    "page": 1,
    "limit": 20,
    "totalListening": 58,
    "totalPages": 3,
    "hasNextPage": true
  }
}
```

---

# Notifications

Authentication required.

Notifications are returned from newest to oldest.

---

## Get Notifications

GET

```
/notifications?page=1&limit=20
```

### Response

```json
{
  "success": true,
  "data": {
    "notifications": [],
    "page": 1,
    "limit": 20,
    "totalNotifications": 25,
    "totalPages": 2,
    "hasNextPage": true,
    "unreadCount": 4
  }
}
```

---

## Mark Notification as Read

PATCH

```
/notifications/:id/read
```

### Response

```json
{
  "success": true,
  "message": "Notification marked as read."
}
```

---

## Mark All Notifications as Read

PATCH

```
/notifications/read-all
```

### Response

```json
{
  "success": true,
  "message": "All notifications marked as read.",
  "modifiedCount": 4
}
```

---

# Notification Types

| Type | Description |
|------|-------------|
| LIKE | Someone liked your sound |
| VOICE_REPLY | Someone replied to your sound |
| TUNE_IN | Someone tuned in to you |
| TIME_CAPSULE | Reserved for future versions |
| SYSTEM | System notification |

---

# Pagination

All paginated endpoints return:

```json
{
  "page": 1,
  "limit": 20,
  "totalPages": 5,
  "hasNextPage": true
}
```

---

# Frontend Notes

## Authentication

Always send JWT for protected endpoints.

```
Authorization: Bearer <access_token>
```

---

## Upload Flow

Upload Audio

↓

Receive audio URL

↓

Create Post

or

↓

Create Voice Reply

---

## Infinite Scroll

Use infinite scrolling for:

- Feed
- User Posts
- Search Users
- Search Posts
- Saved Posts
- Voice Replies
- Notifications
- Listeners
- Listening

---

## Tune In

UI should always display **Tune In**.

Backend internally uses the Follow relationship.

---

## Avatar

Avatar field name:

```
avatarUrl
```

---

## Editable Profile Fields

- username
- displayName
- bio
- avatarUrl

---

## Editable Post Fields

- caption
- imageUrl

Audio cannot be edited.

If the user wants to change the audio, the post must be deleted and recreated.

---

## Feed Strategy (MVP)

The feed should prioritize content in the following order:

1. Posts from tuned-in users.
2. Posts related to user interests.
3. New voices.
4. Trending posts.

The recommendation algorithm will become smarter in future versions.

---

# Error Messages

Examples:

```json
{
  "success": false,
  "message": "Post not found."
}
```

```json
{
  "success": false,
  "message": "Unauthorized."
}
```

```json
{
  "success": false,
  "message": "Validation failed."
}
```

---

# Planned Features (Post-MVP)

- Time Capsule
- SMS Invitations
- Deep Links
- Share Links
- Push Notifications
- Socket.io Realtime
- Personalized Recommendation Engine
- User Verification
- Playlists / Collections
- Listening History
- Audio Analytics
- Scheduled Voice Messages

---

# Project Status (Current MVP)

## Completed

- Authentication
- User Profile
- Upload Audio
- Create Post
- Feed
- Search
- Tune In
- Likes
- Saved Posts
- Voice Replies
- Notifications
- Update Post
- Delete Post

---

## Next Phase

- Backend Review
- Security Improvements
- Performance Optimization
- React Native Development

---

# End of Document