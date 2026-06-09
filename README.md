# Post Management App

A simple Full Stack Post Management Application built using:

* FastAPI (Backend)
* React.js (Frontend)

---

# Features

* View all posts
* Create new post
* Delete post
* Loading state
* API error handling
* Clean UI

---

# Project Structure

```bash
backend/
frontend/
README.md
```

---

# Backend Setup

```bash
cd backend

python3 -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

Backend URL:

```bash
http://127.0.0.1:8000
```

---

# Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend URL:

```bash
http://localhost:3000
```

---

# API Endpoints

## GET /posts

Return all posts.

---

## POST /posts

Create a new post.

Example:

```json
{
  "title": "New Post",
  "body": "This is a new post"
}
```

---

## DELETE /posts/:id

Delete a post.

---

# Technologies Used

* FastAPI
* React.js
* JavaScript
* CSS
