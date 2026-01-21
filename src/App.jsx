import React, { useState, useEffect } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [error, setError] = useState(null); // To store errors

  // Fetch posts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }
        return res.json();
      })
      .then((data) => setPosts(data))
      .catch((err) => setError(err.message)); // Catch fetch errors
  }, []);

  // Add a new post
  const handleAddPost = () => {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      body: JSON.stringify({ title: newPost }),
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to add post");
        }
        return res.json();
      })
      .then((data) => setPosts([data, ...posts]))
      .catch((err) => setError(err.message)); // Catch errors
  };

  return (
    <div>
      <h1>Posts</h1>
      {error && <p style={{ color: "red" }}>Error: {error}</p>} {/* Show errors */}
      <input
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
        placeholder="New post"
      />
      <button onClick={handleAddPost}>Add Post</button>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
