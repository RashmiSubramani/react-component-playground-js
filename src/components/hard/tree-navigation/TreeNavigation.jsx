import React, { useState } from "react";
import { FiChevronDown, FiChevronRight } from "react-icons/fi";
import "./styles.css";

function TreeNode({
  node, // current node object { id, name, type, children }
  selectedIds, // Set of currently selected node ids
  toggleCheckbox, // handler for checkbox toggle
  toggleFolder, // handler for expand / collapse
  expandedIds, // Set of expanded folder ids
}) {
  const isFolder = node.type === "folder";
  const isExpanded = expandedIds.has(node.id);

  return (
    <div
      className={`tn-node ${isFolder ? "tn-folder" : "tn-file"}`}
      data-testid={`node-${node.id}`}
    >
      <div className="tn-node-content">
        {/*
          Expand / Collapse Button
          - Rendered only for folders
          - Uses expandedIds to decide arrow direction
        */}
        {isFolder && (
          <button
            onClick={() => toggleFolder(node.id)}
            data-testid={`toggle-${node.id}`}
            className="tn-toggle-btn"
          >
            {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
          </button>
        )}
        {/*
          Checkbox
          - Controlled input
          - checked state comes from selectedIds Set
        */}
        <input
          type="checkbox"
          checked={selectedIds.has(node.id)}
          onChange={() => toggleCheckbox(node, !selectedIds.has(node.id))}
          data-testid={`checkbox-${node.id}`}
        />
        <span>{node.name}</span>
      </div>
      {/*
        Recursive rendering of children
        - Only if:
          1. Node is a folder
          2. Folder is expanded
          3. Folder has children
      */}
      {isFolder && isExpanded && node.children && (
        <div className="tn-children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              selectedIds={selectedIds}
              toggleCheckbox={toggleCheckbox}
              toggleFolder={toggleFolder}
              expandedIds={expandedIds}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const tree = [
  {
    id: "1",
    name: "Root",
    type: "folder",
    children: [
      { id: "2", name: "File1.txt", type: "file" },
      {
        id: "3",
        name: "Folder1",
        type: "folder",
        children: [{ id: "4", name: "File2.txt", type: "file" }],
      },
    ],
  },
];

export default function TreeNavigation() {
  const [selectedIds, setSelectedIds] = useState(new Set()); // Stores ids of checked nodes
  const [expandedIds, setExpandedIds] = useState(new Set(["1"])); // Stores ids of expanded folders - root expanded by default

  // Toggle folder expand / collapse
  const toggleFolder = (id) => {
    setExpandedIds((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(id)) {
        newSet.delete(id); // collapse
      } else {
        newSet.add(id); // expand
      }

      return newSet;
    });
  };

  /* --------------------------------------------------
     Toggle checkbox (main entry point)
  -------------------------------------------------- */
  const toggleCheckbox = (node, checked) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);

      // 1️⃣ Update current node + all its children (DOWNWARD)
      updateChildren(node, newSet, checked);

      // 2️⃣ Recalculate all parent nodes (UPWARD)
      updateParents(node.id, tree, newSet);

      return newSet;
    });
  };

  /* --------------------------------------------------
     DOWNWARD: Update node and all descendants
     - Used when clicking a folder checkbox
  -------------------------------------------------- */
  const updateChildren = (node, ids, checked) => {
    // You were thinking:
    // "If checked is true, shouldn't we uncheck ?"
    // That would be true only if checked meant "currently checked".

    // But here:
    //   checked = "apply this state"
    if (checked) {
      ids.add(node.id);
    } else {
      ids.delete(node.id);
    }

    // Recursively update children
    if (node.children) {
      node.children.forEach((child) => updateChildren(child, ids, checked));
    }
  };

  /* --------------------------------------------------
     UPWARD: Update parent nodes based on children
     Rule:
     - Parent is checked ONLY if ALL children are checked
  -------------------------------------------------- */
  const updateParents = (nodeId, tree, ids) => {
    // Find immediate parent of a node
    const findParent = (id, nodes) => {
      for (const node of nodes) {
        // If any child of this node matches the id,
        // then this node is the parent
        if (node.children && node.children.some((child) => child.id === id)) {
          return node;
        }

        // Otherwise, search deeper in the subtree
        if (node.children) {
          const found = findParent(id, node.children);
          if (found) return found;
        }
      }
      // No parent found (root node case)
      return null;
    };

    // Start checking from the clicked node
    let currentId = nodeId;

    // Traverse upwards until root
    while (currentId) {
      // Find immediate parent of current node
      const parent = findParent(currentId, tree);

      // If no parent exists, we reached the root
      if (!parent) break;

      // Check if ALL children are selected
      const allChildrenChecked = parent.children.every((child) =>
        ids.has(child.id)
      );

      /**
       * Apply parent selection rule:
       * - ALL children checked  → check parent
       * - ANY child unchecked → uncheck parent
       */
      if (allChildrenChecked) {
        ids.add(parent.id);
      } else {
        ids.delete(parent.id);
      }

      // Move one level up and repeat
      currentId = parent.id;
    }
  };

  return (
    <div className="tn-container" data-testid="tree-container">
      <h2>Folder Navigation</h2>

      {tree.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          selectedIds={selectedIds}
          toggleCheckbox={toggleCheckbox}
          toggleFolder={toggleFolder}
          expandedIds={expandedIds}
        />
      ))}
    </div>
  );
}
