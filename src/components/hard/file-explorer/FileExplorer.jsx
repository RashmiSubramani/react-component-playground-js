import { useState } from "react";
import { FiFolder, FiFolderPlus, FiFile, FiChevronRight, FiChevronDown, FiX, FiPlus } from "react-icons/fi";
import "./styles.css";

// Sample file system structure with nested folders and files
const sampleData = [
  {
    id: "1",
    name: "public",
    isFolder: true,
    children: [{ name: "index.html", isFolder: false }],
  },
  {
    id: "2",
    name: "src",
    isFolder: true,
    children: [
      {
        id: "3",
        name: "components",
        isFolder: true,
        children: [
          {
            id: "4",
            name: "test",
            isFolder: true,
            children: [
              {
                id: "5",
                name: "file.js",
                isFolder: false,
              },
            ],
          },
        ],
      },
      {
        id: "6",
        name: "App.jsx",
        isFolder: false,
      },
      {
        id: "7",
        name: "data.json",
        isFolder: false,
      },
      {
        id: "8",
        name: "index.js",
        isFolder: false,
      },
      {
        id: "9",
        name: "styles.css",
        isFolder: false,
      },
    ],
  },
  { name: "package.json", isFolder: false },
];

/**
 * Implementation Steps:
 * i) Create sample data and create correct components for recursion(not just the specific node to render but list of nodes to render)
 * ii) Expand/Collapse feature for folders
 * iii) now all folders will expand and collapse if you have isExpanded state as boolean
 * iv) to make individual folders expand, make isExpanded as object and add logic
 * v) Add/Remove File/Folder
 */

export default function FileExplorer() {
  const [data, setData] = useState(sampleData);
  // Input management state
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [parentId, setParentId] = useState(null);

  // Show input box for adding new folder
  function showAddFolderInput(targetParentId) {
    setParentId(targetParentId);
    setShowInput(true);
    setInputValue("");
  }

  // Add new folder to specific parent folder
  function addFolder() {
    const name = inputValue.trim();

    // Don't add if name is empty
    if (!name) return;

    // Recursive function to traverse and update the tree structure
    const updateTree = (list) => {
      return list.map((node) => {
        // STEP 1: Check if this is the target parent node where we want to add folder
        if (node.id === parentId) {
          return {
            ...node, // Keep all existing properties
            children: [
              ...(node.children || []), // Spread existing children (or empty array if no children)
              {
                // Add new folder object
                id: Date.now(), // Generate unique id using timestamp
                name: name,
                isFolder: true,
                children: [], // New folder starts empty
              },
            ],
          };
        }

        // STEP 2: If this node has children, recursively search in them
        // This handles nested folder structures (folders inside folders)
        if (node.children) {
          return {
            ...node,
            children: updateTree(node.children), // Recursive call for children
          };
        }

        // STEP 3: If not target node and no children, return unchanged
        return node;
      });
    };

    // Update the main data state with modified tree
    setData((prev) => updateTree(prev));

    // Hide input after adding
    cancelAddFolder();
  }

  // Cancel adding folder and hide input
  function cancelAddFolder() {
    setShowInput(false);
    setInputValue("");
    setParentId(null);
  }

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();
    addFolder();
  }

  // Delete folder by ID
  // function deleteFolder(targetId) {
  //   // Recursive function to traverse and remove the target node
  //   const deleteFromTree = (list) => {
  //     return list.filter((node) => {
  //       // If this is the target node, filter it out (delete it)
  //       if (node.id === targetId) {
  //         return false;
  //       }

  //       // If this node has children, recursively search and delete from children
  //       if (node.children) {
  //         node.children = deleteFromTree(node.children);
  //       }

  //       return true;
  //     });
  //   };

  //   // Update the main data state with the node removed
  //   setData((prev) => deleteFromTree(prev));
  // }

  function deleteFolder(targetId) {
    //actually delete folder and file
    function deleteFromTree(list) {
      return list
        .filter((item) => item.id !== targetId)
        .map((item) => {
          if (item.children && item.children.length > 0) {
            return {
              ...item,
              children: deleteFromTree(item.children),
            };
          }
          return item;
        });
    }

    setData((prev) => deleteFromTree(prev));
  }

  return (
    <div className="fe-overallContainer">
      <IndividualNode
        data={data}
        showAddFolderInput={showAddFolderInput}
        showInput={showInput}
        parentId={parentId}
        inputValue={inputValue}
        setInputValue={setInputValue}
        handleSubmit={handleSubmit}
        cancelAddFolder={cancelAddFolder}
        deleteFolder={deleteFolder}
      />
    </div>
  );
}

// Component to render individual nodes and handle expand/collapse
function IndividualNode({
  data,
  showAddFolderInput,
  showInput,
  parentId,
  inputValue,
  setInputValue,
  handleSubmit,
  cancelAddFolder,
  deleteFolder,
}) {
  // State to track which folders are expanded/collapsed
  // Using object to track individual folder states: { "folderName": true/false }
  const [isExpanded, setIsExpanded] = useState({});

  return (
    <div className="fe-container">
      {data.map((node) => {
        return (
          <div key={node.id}>
            {/* Individual node container */}
            <div className="fe-individualNode">
              <span>
                {/* Show expand/collapse icon only for folders */}
                {node.isFolder && (
                  <span
                    onClick={() =>
                      // Toggle expanded state for this specific folder
                      setIsExpanded((prev) => ({
                        ...prev,
                        [node.name]: !prev[node.name], // Flip the boolean value
                      }))
                    }
                  >
                    {/* Show chevron down if expanded, right if collapsed */}
                    {isExpanded?.[node.name] ? <FiChevronDown /> : <FiChevronRight />}
                  </span>
                )}
                {/* File/folder icon */}
                {node.isFolder ? <FiFolder /> : <FiFile />}
                {/* Display file/folder name */}
                <span>{node.name}</span>
              </span>

              {/* Show action buttons only for folders */}
              {node.isFolder && (
                <div className="fe-actionButtons">
                  <span
                    className="fe-addIcon"
                    onClick={() => showAddFolderInput(node.id)} // Show input for this folder
                  >
                    <FiPlus />
                  </span>
                  <span
                    className="fe-deleteIcon"
                    onClick={() => deleteFolder(node.id)} // Delete this folder
                  >
                    <FiX />
                  </span>
                </div>
              )}
            </div>

            {/* Show input form inline when adding to this specific folder */}
            {showInput && parentId === node.id && (
              <form onSubmit={handleSubmit} className="fe-addFolderForm">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter folder name"
                  className="fe-folderInput"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      cancelAddFolder();
                    }
                  }}
                />
                <button type="submit" className="fe-addButton">
                  Add
                </button>
                <button
                  type="button"
                  onClick={cancelAddFolder}
                  className="fe-cancelButton"
                >
                  Cancel
                </button>
              </form>
            )}

            {/* Render children only if folder is expanded and has children */}
            {isExpanded?.[node.name] && node.children && (
              <IndividualNode
                data={node.children}
                showAddFolderInput={showAddFolderInput}
                showInput={showInput}
                parentId={parentId}
                inputValue={inputValue}
                setInputValue={setInputValue}
                handleSubmit={handleSubmit}
                cancelAddFolder={cancelAddFolder}
                deleteFolder={deleteFolder}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
