import { useState } from "react";
import { FiHeart } from "react-icons/fi";
import "./styles.css";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newPost = {
      id: Date.now(),
      author: "You",
      content: text,
      likes: 0,
      liked: false,
      createdAt: Date.now(),
    };

    setPosts([newPost, ...posts]);
    setText("");
  };

  const toggleLike = (id) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  return (
    <div className="feed-container">
      <form className="feed-create-post" onSubmit={handleSubmit}>
        <textarea
          className="feed-post-input"
          placeholder="What's happening?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="Create post"
        />
        <button className="feed-post-btn" type="submit">
          Post
        </button>
      </form>

      <div className="feed-post-list">
        {posts.map((post) => (
          <div className="feed-post-card" key={post.id}>
            <div className="feed-post-header">
              <strong>{post.author}</strong>
              <span className="feed-post-time">
                {new Date(post.createdAt).toLocaleTimeString()}
              </span>
            </div>

            <p className="feed-post-content">{post.content}</p>

            <button
              className={`feed-like-btn ${post.liked ? "feed-liked" : ""}`}
              onClick={() => toggleLike(post.id)}
              aria-pressed={post.liked}
            >
              <FiHeart /> {post.likes}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
