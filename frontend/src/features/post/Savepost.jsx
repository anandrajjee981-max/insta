import React, { useState, useEffect } from "react";
import "../style/save.scss"; 
import { usePost } from "./Hooks/Usepost";
import Navbar from "../components/Navbar";

const Savepost = () => {
  const [savedPosts, setSavedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);

  const { handleallsave, handledelete } = usePost();

  useEffect(() => {
    const fetchSavedPosts = async () => {
      try {
        if (handleallsave) {
          const response = await handleallsave();
          if (response && response.save && Array.isArray(response.save)) {
            setSavedPosts(response.save);
          } else if (Array.isArray(response)) {
            setSavedPosts(response);
          } else {
            setSavedPosts([]);
          }
        }
      } catch (err) {
        console.error("Error fetching saved posts:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSavedPosts();
  }, [handleallsave]);

  // Yahan handledelete ke andar ab sahi se post ki ID pass ho rahi hai
  const handleUnsaveAction = async (postId, saveRecordId) => {
    if (processingId) return;
    setProcessingId(postId);

    // Optimistic UI update: Pehle hi screen se hata do fast feel ke liye
    const backupPosts = [...savedPosts];
    setSavedPosts((prev) => 
      prev.filter((item) => item.postsave?._id !== postId && item._id !== saveRecordId)
    );

    try {
      // API call mein post ki ID pass kar rahe hain
      await handledelete(postId); 
    } catch (err) {
      console.error("Unsave failed:", err);
      // Agar API fail ho jaye toh post wapas le aao
      setSavedPosts(backupPosts);
    } finally {
      setProcessingId(null);
    }
  };

  if (loading) {
    return (
      <div className="instagram-dark-wrapper">
        <Navbar />
        <div className="feed-loading-state">
          Loading your bookmarks...
        </div>
      </div>
    );
  }

  return (
    <div className="instagram-dark-wrapper">
      <Navbar />
      
      <div className="app-feed-container">
        {savedPosts && savedPosts.length > 0 ? (
          savedPosts.map((elem) => {
            const postDetail = elem.postsave;
            if (!postDetail) return null;

            const actualPostId = postDetail._id; // Original Post ID
            const saveRecordId = elem._id;      // Saved Record ID
            
            let authorName = "anonymous";
            let userAvatar = "https://via.placeholder.com/150"; 

            if (postDetail.user && typeof postDetail.user === "object") {
              authorName = postDetail.user.username || "anonymous";
              userAvatar = postDetail.user.profileimage || userAvatar; 
            } else if (typeof postDetail.user === "string") {
              authorName = `user_${postDetail.user.slice(-6)}`;
            }

            return (
              <article key={saveRecordId} className="instagram-dark-post">
                
                {/* 1. Header Section */}
                <div className="post-header-row">
                  <div className="profile-identity-group">
                    <img
                      src={userAvatar}
                      alt={`${authorName}'s avatar`}
                      className="author-avatar-img"
                    />
                    <span className="author-username-text">
                      {authorName}
                    </span>
                  </div>
                  <div className="options-action-trigger">
                    <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
                      <circle cx="12" cy="12" r="1.5"></circle>
                      <circle cx="6" cy="12" r="1.5"></circle>
                      <circle cx="18" cy="12" r="1.5"></circle>
                    </svg>
                  </div>
                </div>

                {/* 2. Media Section */}
                <div className="post-media-frame">
                  <img 
                    src={postDetail.image} 
                    alt="Post content" 
                    loading="lazy"
                    className="media-content-display"
                  />
                </div>

                {/* 3. Actions / Controls Row */}
                <div className="post-actions-interactive-row">
                  <div className="action-buttons-group-left">
                    <button className="interaction-control-btn" aria-label="Comment">
                      <svg stroke="currentColor" fill="none" strokeWidth="2" height="24" viewBox="0 0 24 24" width="24">
                        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                      </svg>
                    </button>
                  </div>

                  {/* Bookmark Button - Yahan actualPostId bhej rahe hain */}
                  <button 
                    onClick={() => handleUnsaveAction(actualPostId, saveRecordId)}
                    disabled={processingId === actualPostId}
                    className="bookmark-save-toggle-btn active-saved"
                    aria-label="Unsave post"
                  >
                    <svg stroke="currentColor" fill="currentColor" strokeWidth="0" height="24" viewBox="0 0 24 24" width="24">
                      <path d="M19 3H5c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"></path>
                    </svg>
                  </button>
                </div>

                {/* 4. Captions Content Block */}
                {postDetail.caption && (
                  <div className="post-metadata-caption-block">
                    <span className="bold-author-tag">{authorName}</span>
                    <span className="caption-body-text">{postDetail.caption}</span>
                  </div>
                )}

              </article>
            );
          })
        ) : (
          <div className="feed-empty-state">
            No bookmarked posts found.
          </div>
        )}
      </div>
    </div>
  );
};

export default Savepost;