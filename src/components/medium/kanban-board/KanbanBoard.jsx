import React, { useState } from "react";
import "./styles.css";

// Fixed list of columns in the Kanban board
const columns = ["todo", "in-progress", "completed"];

export default function KanbanBoard() {
  const [inputValue, setInputValue] = useState(""); // Stores the value typed task in the input box
  const [taskList, setTaskList] = useState([]); // Stores all tasks: { id, title, status }
  const [editableInput, setEditableInput] = useState(""); // Stores temporary edited text when editing a task
  const [editingTaskId, setEditingTaskId] = useState(null); // Which task is currently in edit mode (null = none)

  // ADD A NEW TASK
  const addTask = () => {
    if (!inputValue.trim()) return; // prevent empty tasks
    // Add new task to the list
    setTaskList([
      ...taskList,
      {
        id: Date.now(), // simple unique ID
        title: inputValue.trim(),
        status: "todo", // always added to TODO column
      },
    ]);

    setInputValue(""); // clear input box
  };

  // MOVE TASK LEFT / RIGHT
  const moveTask = (id, direction) => {
    setTaskList((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          const currentIndex = columns.indexOf(task.status); // finding index of your task status. Say task.status="in progress" then columns.indexOf("in progress") will return 1. (TODO -0 , In progress - 1, COmpleted - 2)
          const newIndex =
            direction === "right" ? currentIndex + 1 : currentIndex - 1;

          // Prevent moving outside column range (0 - 2)
          if (newIndex < 0 || newIndex > 2) return task;

          // Return updated task with new status
          return { ...task, status: columns[newIndex] };
        }
        return task;
      })
    );
  };

  // DELETE TASK
  const deleteTask = (id) => {
    setTaskList((prev) => prev.filter((item) => item.id !== id));
  };

  // SAVE EDITED TASK TITLE
  const saveTitle = (id) => {
    if (!editableInput.trim()) return; // empty titles not allowed

    setTaskList((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: editableInput.trim() } : task
      )
    );

    // Exit edit mode
    setEditingTaskId(null);
    setEditableInput("");
  };

  return (
    <div className="wrapper">
      <h2>Kanban Board</h2>

      {/* Input to add a new task */}
      <input
        placeholder="Enter task"
        className="inputBox"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        data-testid="task-input"
      />

      {/* Button to add new task */}
      <button
        className="addTaskBtn"
        onClick={addTask}
        data-testid="add-task-button"
      >
        Add Task
      </button>

      {/* Main Kanban Board layout */}
      <div className="kanban-board">
        {columns.map((col) => (
          <div key={col} className="column" data-testid={`column-${col}`}>
            <h4>{col.replace("-", " ").toUpperCase()}</h4>

            {/* Show only tasks belonging to this column */}
            {taskList
              .filter((task) => task.status === col)
              .map((task) => (
                <div
                  key={task.id}
                  className="task-card"
                  data-testid={`task-${task.id}`}
                >
                  {/* EDIT MODE - show input box */}
                  {editingTaskId === task.id ? (
                    <input
                      type="text"
                      value={editableInput}
                      onChange={(e) => setEditableInput(e.target.value)}
                      onBlur={() => saveTitle(task.id)} // save on leaving input
                      onKeyDown={(e) => e.key === "Enter" && saveTitle(task.id)} // save on Enter
                      data-testid={`task-title-edit-${task.id}`}
                    />
                  ) : (
                    // NORMAL MODE - show text
                    <p data-testid={`task-title-edit-${task.id}`}>
                      {task.title}
                    </p>
                  )}

                  {/* Row of action buttons */}
                  <div className="action-row">
                    {/* Move LEFT button (not allowed in TODO) */}
                    {col !== "todo" && (
                      <button
                        onClick={() => moveTask(task.id, "left")}
                        className="shiftBtn"
                        data-testid={`move-left-${task.id}`}
                      >
                        ←
                      </button>
                    )}

                    {/* Move RIGHT button (not allowed in COMPLETED) */}
                    {col !== "completed" && (
                      <button
                        onClick={() => moveTask(task.id, "right")}
                        className="shiftBtn"
                        data-testid={`move-right-${task.id}`}
                      >
                        →
                      </button>
                    )}

                    {/* Edit button */}
                    <button
                      className="editBtn"
                      onClick={() => {
                        setEditingTaskId(task.id); // activate edit mode
                        setEditableInput(task.title); // preload current title
                      }}
                      data-testid={`edit-button-${task.id}`}
                    >
                      Edit
                    </button>

                    {/* Delete button */}
                    <button
                      className="deleteBtn"
                      onClick={() => deleteTask(task.id)}
                      data-testid={`delete-button-${task.id}`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// suppose there are 2 cards in todo and 3 cards in in progress, can you tell the flow
// # 🧠 How Rendering Works in the Kanban Board (filter + map Flow)

// Assume this data:
// ## Columns
// columns = ["todo", "in-progress", "completed"];

// ## Tasks
// taskList = [
// { id: 1, title: "Task A", status: "todo" },
// { id: 2, title: "Task B", status: "todo" },

// { id: 3, title: "Task C", status: "in-progress" },
// { id: 4, title: "Task D", status: "in-progress" },
// { id: 5, title: "Task E", status: "in-progress" }
// ];

// ---

// # ✔️ Step-by-Step Render Flow

// ## 1️⃣ `columns.map(...)`
// React loops over each column:
// - `"todo"`
// - `"in-progress"`
// - `"completed"`

// For each column, it renders a separate `<div>`.

// ---

// # 2️⃣ Inside each column → filter the tasks
// React calls:
// taskList.filter(task => task.status === col)
// This gives only those tasks that belong to the current column.

// ---

// ## 🔵 Column: TODO

// Filter:
// task.status === "todo"

// Result:
// [
// { id: 1, title: "Task A" },
// { id: 2, title: "Task B" }
// ]
// So **2 task cards** are rendered here.

// ---

// ## 🟠 Column: IN-PROGRESS

// Filter:
// task.status === "in-progress"

// Result:
// [
// { id: 3, title: "Task C" },
// { id: 4, title: "Task D" },
// { id: 5, title: "Task E" }
// ]

// So **3 task cards** appear in In-Progress.

// ---

// ## 🟢 Column: COMPLETED
// Filter:
// task.status === "completed"

// Result:
// []
// So **no cards** appear.

// ---

// # 3️⃣ The `.map()` part

// After filtering, React maps each task to JSX:
// <div key={task.id} class="task-card"> {task.title} </div> ```
// Which creates task cards inside the correct column.

// Final reference UI :
// COLUMN: TODO
//   • Task A
//   • Task B

// COLUMN: IN-PROGRESS
//   • Task C
//   • Task D
//   • Task E

// COLUMN: COMPLETED
//   (empty)

// Summary
// - filter + map is used because:
// - filter selects tasks belonging to that column
// - map renders each of those tasks into JSX
// - Ensures each column automatically updates when a task moves
// - This is the cleanest and most scalable way to render Kanban board columns.
