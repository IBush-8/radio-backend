# Radio API Documentation

Base URL

```
http://localhost:3000/api/v1
```

---

# Authentication

## Register

Create new user.

### Endpoint

```
POST /auth/register
```

### Request Body

```json
{
  "username": "amir",
  "displayName": "Amir Mohammad",
  "email": "amir@test.com",
  "password": "12345678"
}
```

### Success Response

Status

```
201 Created
```

```json
{
  "success": true,
  "message": "User registered successfully.",
  "data": {
    "user": {
      "_id": "...",
      "username": "amir",
      "displayName": "Amir Mohammad",
      "email": "amir@test.com",
      "avatarUrl": null,
      "bio": "",
      "followersCount": 0,
      "followingCount": 0,
      "postsCount": 0,
      "isVerified": false
    },
    "token": "JWT_TOKEN"
  }
}
```

---

## Login

### Endpoint

```
POST /auth/login
```

### Request Body

```json
{
  "email": "amir@test.com",
  "password": "12345678"
}
```

### Success Response

Status

```
200 OK
```

```json
{
  "success": true,
  "message": "Login successful.",
  "data": {
    "user": {
      "_id": "...",
      "username": "amir",
      "displayName": "Amir Mohammad",
      "email": "amir@test.com",
      "avatarUrl": null,
      "bio": "",
      "followersCount": 0,
      "followingCount": 0,
      "postsCount": 0,
      "isVerified": false
    },
    "token": "JWT_TOKEN"
  }
}
```

---

## Get Current User

### Endpoint

```
GET /auth/me
```

### Headers

```
Authorization: Bearer JWT_TOKEN
```

### Success Response

Status

```
200 OK
```

```json
{
  "success": true,
  "message": "User fetched successfully.",
  "data": {
    "user": {
      "_id": "...",
      "username": "amir",
      "displayName": "Amir Mohammad",
      "email": "amir@test.com",
      "avatarUrl": null,
      "bio": "",
      "followersCount": 0,
      "followingCount": 0,
      "postsCount": 0,
      "isVerified": false
    }
  }
}
```

---

# Error Response

All endpoints return errors in the same format.

Status

```
400 / 401 / 403 / 404 / 500
```

```json
{
  "success": false,
  "message": "Error message"
}
```

---

# Authorization

Protected endpoints require:

```
Authorization: Bearer JWT_TOKEN
```

---

# Response Format

Every successful response follows this structure.

```json
{
  "success": true,
  "message": "Success message",
  "data": {}
}
```

Every failed response follows this structure.

```json
{
  "success": false,
  "message": "Error message"
}
```
