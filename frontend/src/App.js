import React, { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000";

function App() {

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  // Fetch Posts
  const fetchPosts = async () => {

    try {

      setLoading(true);

      const response = await fetch(`${API_URL}/posts`);

      if (!response.ok) {
        throw new Error("Failed to fetch posts");
      }

      const data = await response.json();

      setPosts(data);

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  };

  // Create Post
  const createPost = async (e) => {

    e.preventDefault();

    try {

      const response = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          body,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create post");
      }

      setTitle("");
      setBody("");

      fetchPosts();

    } catch (err) {

      setError(err.message);

    }
  };

  // Delete Post
  const deletePost = async (id) => {

    try {

      const response = await fetch(`${API_URL}/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete post");
      }

      fetchPosts();

    } catch (err) {

      setError(err.message);

    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container">

      <h1>Post Management App</h1>

      {/* Form */}
      <form onSubmit={createPost} className="form">

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <button type="submit">
          Add Post
        </button>

      </form>

      {/* Loading */}
      {loading && <p>Loading posts...</p>}

      {/* Error */}
      {error && <p className="error">{error}</p>}

      {/* Posts */}
      <div className="posts">

        {posts.map((post) => (

          <div key={post.id} className="post-card">

            <h2>{post.title}</h2>

            <p>{post.body}</p>

            <button
              onClick={() => deletePost(post.id)}
              className="delete-btn"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;