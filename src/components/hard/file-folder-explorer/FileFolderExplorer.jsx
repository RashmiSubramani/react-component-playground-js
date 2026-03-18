import { useState } from "react";
import FileAndFolder from "./FileAndFolder";
import "./styles.css";

const initialData = [
  {
    id: 1,
    name: "public",
    isFolder: true,
    children: [{ id: 2, name: "index.html", isFolder: false }],
  },
  {
    id: 3,
    name: "src",
    isFolder: true,
    children: [
      { id: 4, name: "App.js", isFolder: false },
      { id: 5, name: "index.js", isFolder: false },
    ],
  },
  { id: 6, name: "package.json", isFolder: false },
];

export default function FileFolderExplorer() {
  const [data, setData] = useState(initialData); // Tree data
  const [idCounter, setIdCounter] = useState(7); // Used to generate unique ids for new nodes
  const [showModal, setShowModal] = useState(false); // Modal visibility
  const [modalInfo, setModalInfo] = useState({
    parentId: null,
    isFolder: false,
  }); // Info about what we are adding (file / folder + parent)
  const [inputValue, setInputValue] = useState(""); // Input value inside modal

  // -----------------------------
  // OPEN MODAL (Add file / folder)
  // -----------------------------
  const openModal = (parentId, isFolder) => {
    setModalInfo({ parentId, isFolder });
    setInputValue("");
    setShowModal(true);
  };

  // -----------------------------
  // ADD FILE / FOLDER
  // -----------------------------
  const handleModalSubmit = () => {
    const { parentId, isFolder } = modalInfo;
    const name = inputValue.trim();

    if (!name) return;

    // New node to be added
    const newItem = {
      id: idCounter,
      name,
      isFolder,
    };

    if (isFolder) {
      newItem.children = [];
    }

    // Recursive helper to insert node
    const updateTree = (nodes) =>
      nodes.map((node) => {
        // If this is the target parent folder
        if (node.id === parentId && node.isFolder) {
          return {
            ...node,
            children: [...(node.children || []), newItem],
          };
        }

        // Traverse deeper if children exist
        if (node.children) {
          return {
            ...node,
            children: updateTree(node.children),
          };
        }

        return node;
      });

    setData(updateTree(data));
    setIdCounter((prev) => prev + 1);
    setShowModal(false);
  };

  // -----------------------------
  // DELETE FILE / FOLDER
  // -----------------------------
  const deleteNode = (nodes, targetId) => {
    const result = [];

    for (const node of nodes) {
      if (node.id === targetId) continue; // We do NOT add that node to the result array

      if (node.children) {
        result.push({
          ...node,
          children: deleteNode(node.children, targetId),
        });
      } else {
        result.push(node);
      }
    }

    return result;
  };

  const handleRemove = (targetId) => {
    setData((prev) => deleteNode(prev, targetId));
  };

  return (
    <div>
      <h2>File Explorer</h2>

      <FileAndFolder data={data} onAdd={openModal} onRemove={handleRemove} />

      {/* ADD MODAL */}
      {showModal && (
        <div className="ff-modal-backdrop">
          <div className="ff-modal">
            <h3>Enter {modalInfo.isFolder ? "folder" : "file"} name</h3>

            <input
              className="ff-modal-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
            />

            <div className="ff-modal-actions">
              <button
                className="ff-modal-btn ff-add-btn"
                onClick={handleModalSubmit}
                data-testid="add"
              >
                Add
              </button>

              <button
                className="ff-modal-btn ff-cancel-btn"
                onClick={() => setShowModal(false)}
                data-testid="cancel"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
