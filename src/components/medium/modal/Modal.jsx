import React, { useState } from "react";
import "./styles.css";

function Modal() {
  const [isOpen, setIsOpen] = useState(false);

  function handleOpen() {
    setIsOpen(true);
  }

  function handleClose() {
    setIsOpen(false);
  }

  return (
    <div className="page-container">
      <h1>Modal Popup</h1>

      <button className="btn-open" onClick={handleOpen}>
        Open Modal
      </button>

      {isOpen && (
        <div className="modal-backdrop" onClick={handleClose}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            {/* e.stopPropagation() - prevent close when clicking inside modal */}
            <h2>Modal Header</h2>
            <p>This is the modal body</p>

            <button className="btn-close" onClick={handleClose}>
              Close Modal
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Modal;
