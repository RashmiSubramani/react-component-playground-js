import React, { useState } from "react";
import "./styles.css";

// Mock Comment Data (initial state)
const mockComments = [
  {
    id: 1,
    text: "Happy New Year folks! What are your resolutions this year?",
    replies: [
      {
        id: 2,
        text: "Same to you. I am planning to join a gym.",
        replies: [
          {
            id: 3,
            text: "I tried last year and gave up.",
            replies: [
              {
                id: 4,
                text: "Good on you, nothing is more important than good health.",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

// Counter for generating unique IDs
let idCounter = 4;

export default function CommentApp() {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState("");

  // -----------------------------------
  // Add a reply recursively
  // -----------------------------------
  const addReply = (id, text) => {
    //create comment object for reply
    const replyObj = {
      id: ++idCounter,
      text,
      replies: [],
    };

    const addNestedReply = (commentList) => {
      return commentList.map((comment) => {
        if (comment.id === id) {
          return {
            ...comment,
            replies: [...comment.replies, replyObj],
          };
        }

        return {
          ...comment,
          replies: addNestedReply(comment.replies),
        };
      });
    };

    setComments((prev) => addNestedReply(prev));
  };

  // -----------------------------------
  // Add a top-level comment
  // -----------------------------------
  const addComment = () => {
    if (!newComment.trim()) return;

    const newC = {
      id: ++idCounter,
      text: newComment,
      replies: [],
    };

    setComments([...comments, newC]);
    setNewComment("");
  };

  // -----------------------------------
  // Recursive Comment Component
  // -----------------------------------
  const Comment = ({ comment }) => {
    const [showReplyInput, setShowReplyInput] = useState(false);
    const [replyText, setReplyText] = useState("");

    const handleReply = () => {
      if (!replyText.trim()) return;
      addReply(comment.id, replyText);
      setReplyText("");
      setShowReplyInput(false);
    };

    return (
      <div className="cmt-comment">
        <div>{comment.text}</div>

        <button
          className="cmt-reply-btn"
          data-testid={`reply-btn-${comment.id}`}
          onClick={() => setShowReplyInput(!showReplyInput)}
        >
          Add a reply
        </button>

        {showReplyInput && (
          <div className="cmt-reply-box">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
              data-testid={`reply-input-${comment.id}`}
            />
            <button
              onClick={handleReply}
              data-testid={`submit-reply-${comment.id}`}
            >
              Submit
            </button>
          </div>
        )}

        <div className="cmt-replies">
          {comment.replies.map((rep) => (
            <Comment key={rep.id} comment={rep} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="cmt-wrapper">
      <h2>Comment Section</h2>

      <div className="cmt-new-comment">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Type a comment..."
          data-testid="new-comment-input"
        />
        <button onClick={addComment} data-testid="add-comment-btn">
          Add Comment
        </button>
      </div>

      <div className="cmt-comments">
        {comments.map((c) => (
          <Comment key={c.id} comment={c} />
        ))}
      </div>
    </div>
  );
}
