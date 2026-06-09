from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage
posts = []

# Request model
class Post(BaseModel):
    title: str
    body: str


# GET /posts
@app.get("/posts")
def get_posts():
    return posts


# POST /posts
@app.post("/posts", status_code=201)
def create_post(post: Post):

    new_post = {
        "id": len(posts) + 1,
        "title": post.title,
        "body": post.body
    }

    posts.append(new_post)

    return new_post


# DELETE /posts/{id}
@app.delete("/posts/{id}", status_code=200)
def delete_post(id: int):

    for post in posts:
        if post["id"] == id:
            posts.remove(post)
            return {"message": "Post deleted"}

    raise HTTPException(status_code=404, detail="Post not found")