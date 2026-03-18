import { useState } from "react";
import { FiTrash2 } from "react-icons/fi";
import "./styles.css";

//i) Create UI
//ii) Add todo
//iii) Checkbox - checked based on completed
//iv) Strikethrough
export default function TodoList() {
  const [inputValue, setInputValue] = useState("");
  const [todoList, setTodoList] = useState([]);

  function addTodo() {
    if (!inputValue.trim()) return;
    setTodoList([
      ...todoList,
      {
        id: Date.now(), // id:toList.length+1
        text: inputValue.trim(),
        completed: false,
      },
    ]);
    setInputValue("");
  }

  function onDeleteTodo(id) {
    setTodoList(todoList.filter((todo) => todo.id !== id));
  }

  function toggleCheckBox(id) {
    setTodoList(
      todoList.map((todo) => {
        if (todo.id === id) {
          return {
            ...todo,
            completed: !todo.completed,
          };
        } else {
          return todo;
        }
      })
    );
  }

  return (
    <div className="todo-container">
      <div className="todo-input-row">
        <input
          type="text"
          placeholder="Enter todo"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="todo-input"
        />
        <button className="todo-add-btn" onClick={addTodo}>
          Add
        </button>
      </div>
      <ul className="todo-list">
        {todoList.map((todo) => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleCheckBox(todo.id)}
              className="todo-checkbox"
            />
            <span className={`${todo.completed ? "todo-text" : ""}`}>
              {todo.text}
            </span>
            <button
              className="todo-delete-btn"
              onClick={() => onDeleteTodo(todo.id)}
            >
              <FiTrash2 />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
