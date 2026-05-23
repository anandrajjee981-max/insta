import React, { useState, useEffect } from "react";
import "../style/post.scss";
import { usePost } from "./Hooks/Usepost";
import Navbar from "../components/Navbar";

const Feed = ({
  img,
  username,
  caption,
  profileimage,
  isliked,
  id,
  likesCount = 1420,
  timeAgo = "2 hours ago"
}) => {
  const [animateHeart, setAnimateHeart] = useState(false);
  const [saved, setSaved] = useState(false);
  const [localLiked, setLocalLiked] = useState(isliked);
  const [processing, setProcessing] = useState(false);

  const { handlelike, handleunlike } = usePost();

  useEffect(() => {
    setLocalLiked(isliked);
  }, [isliked]);

  const likepost = async () => {
    if (processing) return;
    setProcessing(true);
    const previous = localLiked;

    try {
      setLocalLiked(!previous);
      if (previous) {
        await handleunlike(id);
      } else {
        await handlelike(id);
      }
    } catch (err) {
      console.error("Like failed:", err);
      setLocalLiked(previous);
    } finally {
      setProcessing(false);
    }
  };

  const handleImageDoubleClick = async () => {
    if (processing || localLiked) return;
    setProcessing(true);

    try {
      setLocalLiked(true);
      setAnimateHeart(true);
      setTimeout(() => setAnimateHeart(false), 800);
      await handlelike(id);
    } catch (err) {
      console.error("Double click failed:", err);
      setLocalLiked(false);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="app-feed-wrapper">
     
      <article className="premium-post-card">
        
        {/* Card Header */}
        <div className="card-header">
          <div className="user-profile">
            <div className="avatar-ring">
              <img
                src={profileimage || "https://via.placeholder.com/150"}
                alt={`${username}'s avatar`}
              />
            </div>
            <div className="user-meta">
              <span className="username">{username || "anonymous"}</span>
              <span className="post-time">{timeAgo}</span>
            </div>
          </div>
          <button className="btn-action-icon option-trigger">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <circle cx="12" cy="12" r="2" />
              <circle cx="6" cy="12" r="2" />
              <circle cx="18" cy="12" r="2" />
            </svg>
          </button>
        </div>

        {/* Card Media (Smooth 4:5 Portrait Ratio) */}
        <div className="card-media-box" onDoubleClick={handleImageDoubleClick}>
          <img className="media-img" src={img} alt="post content" loading="lazy" />
          
          {/* Heart Pop Animation Overlay */}
          <div className={`center-heart-overlay ${animateHeart ? "active" : ""}`}>
            <svg fill="#ffffff" height="100" viewBox="0 0 24 24" width="100">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
            </svg>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="card-footer">
          <div className="interaction-row">
            <div className="primary-actions">
              
              {/* Like Button */}
              <button 
                className={`btn-action-icon heart-btn ${localLiked ? "is-liked" : ""}`}
                onClick={likepost}
                disabled={processing}
              >
                {localLiked ? (
                  <svg fill="#ff2f40" height="24" viewBox="0 0 24 24" width="24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
                  </svg>
                ) : (
                  <svg stroke="currentColor" fill="none" strokeWidth="2" height="24" viewBox="0 0 24 24" width="24">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                )}
              </button>

              {/* Modern Message/Comment Button */}
              <button className="btn-action-icon">
                <svg stroke="currentColor" fill="none" strokeWidth="2" height="23" viewBox="0 0 24 24" width="23">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </button>

              {/* Premium Share/Send Button */}
              <button className="btn-action-icon">
                <svg stroke="currentColor" fill="none" strokeWidth="2" height="23" viewBox="0 0 24 24" width="23">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>

            {/* Premium Bookmark/Save Button */}
            <button 
              className={`btn-action-icon save-btn ${saved ? "is-saved" : ""}`}
              onClick={() => setSaved(!saved)}
            >
              <svg stroke="currentColor" fill={saved ? "currentColor" : "none"} strokeWidth="2" height="23" viewBox="0 0 24 24" width="23">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
            </button>
          </div>

          {/* Metrics, Username, & Caption Breakdown */}
          <div className="caption-section">
            <span className="likes-indicator">{localLiked ? likesCount + 1 : likesCount} likes</span>
            <p className="caption-text">
              <span className="author-name">{username || "anonymous"}</span>
              {caption}
            </p>
          </div>
        </div>

      </article>
    </div>
  );
};

export default Feed;