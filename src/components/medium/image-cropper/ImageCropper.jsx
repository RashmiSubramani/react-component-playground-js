import { useRef, useState } from "react";
import Cropper from "react-easy-crop";

import "./styles.css";
// import { getCroppedImg } from "./utils";

// const ImageCarouselWithCropper = () => {
//   const [images, setImages] = useState([
//     { id: 1, src: "https://picsum.photos/id/1015/600/400" },
//     { id: 2, src: "https://picsum.photos/id/1016/600/400" },
//     { id: 3, src: "https://picsum.photos/id/1018/600/400" },
//   ]);

//   const [activeImage, setActiveImage] = useState(null);

//   const handleSaveCrop = (croppedImage) => {
//     setImages((prev) =>
//       prev.map((img) =>
//         img.id === activeImage.id ? { ...img, src: croppedImage } : img
//       )
//     );
//     setActiveImage(null);
//   };

//   return (
//     <>
//       <div className="ic-carousel">
//         {images.map((img) => (
//           <img
//             key={img.id}
//             src={img.src}
//             alt=""
//             className="ic-carousel-image"
//             onClick={() => setActiveImage(img)}
//           />
//         ))}
//       </div>

//       {activeImage && (
//         <CropModal
//           image={activeImage.src}
//           onClose={() => setActiveImage(null)}
//           onSave={handleSaveCrop}
//         />
//       )}
//     </>
//   );
// };

// export default ImageCarouselWithCropper;

// const CropModal = ({ image, onClose, onSave }) => {
//   return (
//     <div className="ic-modal-overlay">
//       <div className="ic-modal">
//         <ImageCropper image={image} onSave={onSave} />
//         <button onClick={onClose} className="ic-btn ic-secondary">
//           Cancel
//         </button>
//       </div>
//     </div>
//   );
// };

// const ImageCropper = ({ image, onSave }) => {
//   const [crop, setCrop] = useState({ x: 0, y: 0 });
//   const [zoom, setZoom] = useState(1);
//   const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

//   const onCropComplete = (_, croppedPixels) => {
//     setCroppedAreaPixels(croppedPixels);
//   };

//   const handleSave = async () => {
//     const croppedImage = await getCroppedImg(image, croppedAreaPixels);
//     onSave(croppedImage);
//   };

//   return (
//     <>
//       <div className="ic-crop-container">
//         <Cropper
//           image={image}
//           crop={crop}
//           zoom={zoom}
//           aspect={4 / 3}
//           onCropChange={setCrop}
//           onZoomChange={setZoom}
//           onCropComplete={onCropComplete}
//         />
//       </div>

//       <input
//         type="range"
//         min={1}
//         max={3}
//         step={0.1}
//         value={zoom}
//         onChange={(e) => setZoom(e.target.value)}
//       />

//       <button onClick={handleSave} className="ic-btn ic-primary">
//         Save Crop
//       </button>
//     </>
//   );
// };

const ImageCropper = () => {
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [croppedImage, setCroppedImage] = useState(null);

  /* Load image from file input */
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result);
    reader.readAsDataURL(file);
  };

  /* Mouse down → start crop */
  const handleMouseDown = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    setCrop({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      width: 0,
      height: 0,
    });
    setIsDragging(true);
  };

  /* Mouse move → resize crop box */
  const handleMouseMove = (e) => {
    if (!isDragging || !crop) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const newWidth = e.clientX - rect.left - crop.x;
    const newHeight = e.clientY - rect.top - crop.y;

    setCrop({ ...crop, width: newWidth, height: newHeight });
    drawCanvas();
  };

  /* Mouse up → stop crop */
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  /* Draw image + crop box */
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = imageRef.current;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    if (crop) {
      ctx.strokeStyle = "red";
      ctx.lineWidth = 2;
      ctx.strokeRect(crop.x, crop.y, crop.width, crop.height);
    }
  };

  /* Crop and save image */
  const handleCrop = () => {
    if (!crop) return;

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = crop.width;
    canvas.height = crop.height;

    ctx.drawImage(
      imageRef.current,
      crop.x,
      crop.y,
      crop.width,
      crop.height,
      0,
      0,
      crop.width,
      crop.height
    );

    setCroppedImage(canvas.toDataURL("image/png"));
  };

  return (
    <div className="ic-wrapper">
      <h2>Basic Image Cropper (Interview Version)</h2>

      <input type="file" accept="image/*" onChange={handleImageUpload} />

      {imageSrc && (
        <>
          <canvas
            ref={canvasRef}
            width={400}
            height={300}
            className="ic-canvas"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
          />

          <img
            ref={imageRef}
            src={imageSrc}
            alt="source"
            className="ic-hidden-img"
            onLoad={drawCanvas}
          />

          <button className="ic-crop-btn" onClick={handleCrop}>
            Crop
          </button>
        </>
      )}

      {croppedImage && (
        <div className="ic-result">
          <h3>Cropped Image</h3>
          <img src={croppedImage} alt="cropped" />
        </div>
      )}
    </div>
  );
};

export default ImageCropper;
