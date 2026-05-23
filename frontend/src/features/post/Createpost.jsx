import React, { useState, useRef, useEffect } from 'react';
import "../style/create.scss";
import { usePost } from './Hooks/Usepost';
import { useNavigate } from 'react-router';

const Createpost = () => {
  const [caption, setCaption] = useState("");
  const [images, setImages] = useState([]); // Array of objects: { file, previewUrl }
  const fileInputRef = useRef(null);
  const { handlesubmit, loading } = usePost();
  const navigate = useNavigate();

  // Clean up Object URLs from browser memory to prevent performance leaks
  useEffect(() => {
    return () => {
      images.forEach(img => URL.revokeObjectURL(img.previewUrl));
    };
  }, [images]);

  // Handle file selection and generate live previews
  const handleFileChange = (e) => {
    if (!e.target.files) return;
    
    const files = Array.from(e.target.files);
    
    const filePreviews = files.map(file => ({
      file: file,
      previewUrl: URL.createObjectURL(file)
    }));

    // If you want to support adding more images to existing ones instead of replacing:
    // setImages(prev => [...prev, ...filePreviews]);
    setImages(filePreviews);
  };

  // Fixed: Made async to prevent the page from shifting before upload completes
const submitHandle = async (e) => {
  e.preventDefault();
  
  if (!images || images.length === 0) {
    alert("Please select an image first!");
    return;
  }

  // Double check that we are sending the array of state data explicitly
  try {
    const res = await handlesubmit(images, caption);
    if (res) {
      navigate('/feed');
    }
  } catch (error) {
    console.error("Submission crash:", error);
  }
};

  if (loading) {
    return (
      <div className='create-post-container'>
        <h2>Uploading your post... Please wait.</h2>
      </div>
    );
  }

  return (
    <div className="create-post-container">
      <div className="create-card">
        <div className="card-header">
          <h3>Create new post</h3>
          {images.length > 0 && (
            <button type="submit" form="postForm" className="share-btn">Share</button>
          )}
        </div>

        <form id="postForm" onSubmit={submitHandle} className="card-body">
          
          {/* Custom File Upload Box */}
          <div className="upload-section">
            {images.length === 0 ? (
              <div className="upload-placeholder" onClick={() => fileInputRef.current.click()}>
                <svg aria-label="Media placeholder icon" viewBox="0 0 97.6 77.3" height="77" width="96" fill="currentColor">
                  <path d="M16.3 24h65a8 8 0 0 1 8 8v39.3a8 8 0 0 1-8 8h-65a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8Zm65 5a3 3 0 0 0-3-3h-65a3 3 0 0 0-3 3v39.3a3 3 0 0 0 3 3h65a3 3 0 0 0 3-3V29Zm-47.5 7.1a5.6 5.6 0 1 1-5.6 5.6 5.6 5.6 0 0 1 5.6-5.6Zm22 17.5a2.5 2.5 0 0 0-3.5 0l-12 12-4-4a2.5 2.5 0 0 0-3.5 0l-15.4 15.5a2.5 2.5 0 1 0 3.5 3.5L23 58.1l4 4a2.5 2.5 0 0 0 3.5 0l12-12 20 20a2.5 2.5 0 1 0 3.5-3.5Z"></path>
                </svg>
                <p>Drag photos and videos here</p>
                <button type="button" className="select-btn">Select from computer</button>
              </div>
            ) : (
              /* Live Image Preview Grid */
              <div className="preview-grid">
                {images.map((img, index) => (
                  <div key={index} className="preview-item">
                    <img src={img.previewUrl} alt={`preview-${index}`} />
                  </div>
                ))}
              </div>
            )}
            
            {/* Hidden Real Input */}
            <input 
              type='file' 
              ref={fileInputRef}
              onChange={handleFileChange}
              multiple 
              accept="image/*"
              style={{ display: 'none' }} 
            />
          </div>

          {/* Caption and Info Section */}
          <div className="info-section">
            <div className="user-profile-mock">
              <div className="avatar"></div>
              <span>your_username</span>
            </div>
            
            <textarea 
              value={caption} 
              onChange={(e) => setCaption(e.target.value)} 
              name='caption' 
              placeholder='Write a caption...'
              maxLength="2200"
            />
            
            <div className="caption-footer">
              <span className="char-count">{caption.length}/2,200</span>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default Createpost;