import { useState } from "react";
import "./styles.css";

/**
 * Sample nested checkbox data structure
 * Each node can have:
 * - id: unique identifier
 * - label: display text
 * - children: optional array of child nodes (creates hierarchy)
 */
const checkBoxdata = [
  {
    id: 1,
    label: "Fruits",
    children: [
      { id: 2, label: "Apple" },
      { id: 3, label: "Banana" },
      {
        id: 4,
        label: "Citrus",
        children: [
          { id: 5, label: "Orange" },
          { id: 6, label: "Lemon" },
        ],
      },
    ],
  },
  {
    id: 7,
    label: "Vegetables",
    children: [
      { id: 8, label: "Carrot" },
      { id: 9, label: "Broccoli" },
    ],
  },
  {
    id: 10,
    label: "Country", // Node without children (leaf node)
  },
];

/**
 * NestedCheckBoxes Component
 * Features implemented:
 * i) Generate UI recursively for nested data structure
 * ii) Add onChange handler for every checkbox
 * iii) Parent selection automatically selects all children
 * iv) Auto-select parent when all children are selected
 */
export default function NestedCheckBoxes() {
  // State to track which checkboxes are checked
  // Format: { nodeId: boolean }
  //   {
  //     1: true,
  //     2: true,
  //     3: true,
  //     4: true,
  //     5: true,
  //     6: true
  //  }
  const [checked, setChecked] = useState({});

  return (
    <CheckboxTree
      data={checkBoxdata}
      checked={checked}
      setChecked={setChecked}
    />
  );
}

/**
 * CheckboxTree Component
 * Renders a recursive tree structure of checkboxes with hierarchical behavior
 *
 * @param {Array} data - Array of checkbox nodes to render
 * @param {Object} checked - Object tracking checked state of all nodes
 * @param {Function} setChecked - Function to update checked state
 */
function CheckboxTree({ data, checked, setChecked }) {
  /**
   * Handle checkbox toggle with hierarchical logic
   * When a checkbox is clicked, this function:
   * 1. Updates the clicked node's state
   * 2. Propagates the state down to all children (if parent is clicked)
   * 3. Bubbles up to update parent states based on children's states
   *
   * @param {number} id - ID of the clicked node
   * @param {boolean} value - New checked state (true/false)
   * @param {Object} node - The complete node object from the data structure
   */
  function toggleNode(id, value, node) {
    setChecked((prev) => {
      // Create a copy of the current state with the new value for clicked node
      let next = { ...prev, [id]: value };

      // STEP 1: Parent-to-Child Propagation
      // When a parent is checked/unchecked, update all its descendants
      function updateChildren(node, isChecked) {
        node.children?.forEach((child) => {
          // Set each child to the same state as parent
          next[child.id] = isChecked;

          // Recursively update grandchildren and beyond
          if (child.children) {
            updateChildren(child, isChecked);
          }
        });
      }

      // Apply parent-to-child updates starting from the clicked node
      updateChildren(node, value);

      // STEP 2: Child-to-Parent Propagation
      // When children change, update parent states accordingly
      function verifyAllChildAreChecked(nodes) {
        nodes.forEach((node) => {
          if (node.children) {
            // Process deeper levels first (bottom-up approach)
            // This ensures we check grandchildren before children, children before parents
            verifyAllChildAreChecked(node.children);

            // After processing all descendants, check if ALL direct children are selected
            const allChildChecked = node.children.every(
              (child) => next[child.id] === true,
            );

            // Update this node's state based on children's states
            // Parent is checked only if ALL children are checked
            next[node.id] = allChildChecked;
          }
        });
      }

      // Start the bottom-up verification from the root nodes
      verifyAllChildAreChecked(checkBoxdata);

      return next;
    });
  }

  return (
    <div className="nc-individualCheckBox">
      {data.map((item) => (
        <div key={item.id} className="nc-node">
          <input
            type="checkbox"
            checked={checked[item.id] || false}
            onChange={(e) => toggleNode(item.id, e.target.checked, item)}
          />
          <label className="nc-label">{item.label}</label>

          {item.children && (
            <CheckboxTree
              data={item.children}
              checked={checked}
              setChecked={setChecked}
            />
          )}
        </div>
      ))}
    </div>
  );
}
