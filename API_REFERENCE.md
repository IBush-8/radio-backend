# Radio Backend API Documentation

## Base URL

```
http://localhost:3000/api/v1
```

---

# Authentication

All protected endpoints require JWT.

Header:

```
Authorization: Bearer <access_token>
```

---

# Authentication APIs

## Register

POST `/auth/register`

### Body

```json
{
  "username": "amir",
  "displayName": "Amir Mohammad",
  "email": "amir@example.com",
  "password": "12345678"
}
```

---

## Login

POST `/auth/login`

### Body

```json
{
  "email": "amir@example.com",
  "password": "12345678"
}
```

### Response

Returns JWT token.

---

# Upload

## Upload Audio

POST `/uploads/audio`

Content-Type:

```
multipart/form-data
```

Field:

```
audio
```

Response:

```json
{
  "url": "/uploads/audio/filename.mp3",
  "duration": 12,
  "size": 84562
}
```

---

# Posts

## Create Post

POST `/posts`

Authentication required.

Body:

```json
{
  "audio": {
    "url": "/uploads/audio/file.mp3",
    "duration": 12,
    "size": 84562
  },
  "image": {
    "url": null
  },
  "caption": "My first post",
  "hashtags": [
    "music",
    "radio"
  ],
  "category": "Voice"
}
```

---

## Feed

GET `/posts?page=1&limit=10`

Returns:

- posts
- page
- limit
- totalPosts
- totalPages
- hasNextPage

Infinite scroll should use page and hasNextPage.

---

# Likes

## Toggle Like

POST

```
/posts/:postId/like
```

Response

```json
{
    "liked": true
}
```

or

```json
{
    "liked": false
}
```

---

# Voice Replies

## Create Voice Reply

POST

```
/posts/:postId/voice-replies
```

Authentication required.

Body

```json
{
  "audio": {
    "url": "/uploads/audio/file.mp3",
    "duration": 10,
    "size": 52000
  }
}
```

---

## Get Voice Replies

GET

```
/posts/:postId/voice-replies?page=1&limit=20
```

Returns paginated voice replies.

---

# Tune In

(Tune In is the product name for Follow.)

---

## Toggle Tune In

POST

```
/users/:userId/tune-in
```

Response

```json
{
    "tunedIn": true
}
```

or

```json
{
    "tunedIn": false
}
```

---

## Listeners

GET

```
/users/:userId/listeners?page=1&limit=20
```

Returns paginated listeners.

---

## Listening

GET

```
/users/:userId/listening?page=1&limit=20
```

Returns paginated listening users.

---

# Profile

## My Profile

GET

```
/users/me
```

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

## Update Profile

PATCH

```
/users/me
```

Body

```json
{
  "displayName": "Amir Mohammad",
  "username": "amir",
  "bio": "Building the future with sound.",
  "avatarUrl": "/uploads/avatar/avatar.png"
}
```

---

# Pagination

All paginated endpoints return:

```json
{
    "page": 1,
    "limit": 10,
    "totalPages": 5,
    "hasNextPage": true
}
```
# Search

## Search Users

GET

Authentication required.

Response:

```json
{
  "users": [],
  "page": 1,
  "limit": 10,
  "totalUsers": 100,
  "totalPages": 10,
  "hasNextPage": true
}
/search/posts?q=rain&page=1&limit=10

---
# Notifications

Authentication required.

---

## Get Notifications

**GET**

```http
/api/v1/notifications?page=1&limit=20
```

### Query Parameters

| Name  | Type   | Required | Default |
| ----- | ------ | -------- | ------- |
| page  | Number | No       | 1       |
| limit | Number | No       | 20      |

### Response

```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "_id": "...",
        "recipient": "...",
        "sender": {
          "_id": "...",
          "username": "amir",
          "displayName": "Amir Mohammad",
          "avatarUrl": "..."
        },
        "type": "LIKE",
        "post": {
          "_id": "...",
          "caption": "Rain at midnight",
          "audio": {
            "url": "/uploads/audio/rain.mp3"
          }
        },
        "voiceReply": null,
        "data": {},
        "isRead": false,
        "createdAt": "...",
        "updatedAt": "..."
      }
    ],
    "page": 1,
    "limit": 20,
    "totalNotifications": 12,
    "totalPages": 1,
    "hasNextPage": false,
    "unreadCount": 3
  }
}
```

---

## Mark Notification as Read

**PATCH**

```http
/api/v1/notifications/:id/read
```

### Response

```json
{
  "success": true,
  "message": "Notification marked as read.",
  "data": {}
}
```

---

## Mark All Notifications as Read

**PATCH**

```http
/api/v1/notifications/read-all
```

### Response

```json
{
  "success": true,
  "message": "All notifications marked as read.",
  "modifiedCount": 5
}
```

---

## Notification Types

| Type         | Description                   |
| ------------ | ----------------------------- |
| LIKE         | Someone liked your sound      |
| VOICE_REPLY  | Someone replied to your sound |
| TUNE_IN      | Someone tuned in to you       |
| TIME_CAPSULE | Reserved for future releases  |
| SYSTEM       | System notifications          |

---

## Notes

* Notifications are returned from newest to oldest.
* Pagination is supported.
* `unreadCount` represents the total number of unread notifications.
* Users do not receive notifications for their own actions.


# Notes for Frontend

- Always send JWT for protected endpoints.
- Feed, User Posts, Listeners, Listening and Voice Replies use infinite scrolling.
- Upload audio first, then use the returned URL when creating posts or voice replies.
- "Tune In" is the UI name. Backend internally uses Follow.
- Avatar field name is **avatarUrl**.