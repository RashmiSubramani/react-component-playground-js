import React, { useState } from "react";
// import "./styles.css";

const ImageGallery = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [imageList, setImageList] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  // Add image URL to gallery
  function addImage() {
    if (!imageUrl.trim()) return; // ignore empty input
    setImageList([...imageList, imageUrl]);
    setImageUrl("");
  }

  // Delete image by index
  function deleteImage(index) {
    setImageList((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <h1>Image Gallery Application</h1>

      {/* Input + button */}
      <div>
        <input
          type="text"
          placeholder="Enter image URL"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />
        <button onClick={addImage}>Add Image</button>
      </div>

      {/* Gallery Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {imageList.map((item, index) => (
          <div key={index} className="image-wrapper">
            {/* Open image in modal */}
            <img
              src={item}
              alt={`img-${index}`}
              className="gallery-img"
              onClick={() => setSelectedImage(item)}
            />

            {/* Delete button */}
            <button onClick={() => deleteImage(index)}>Delete</button>
          </div>
        ))}
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <div
          id="modal"
          className="modal"
          onClick={() => setSelectedImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.8)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={selectedImage}
            alt="Selected"
            className="modal-img"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "90%", maxHeight: "90%", borderRadius: "10px" }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
