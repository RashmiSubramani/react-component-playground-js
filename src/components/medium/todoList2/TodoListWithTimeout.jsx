import React, { useState, useEffect } from "react";
import "./styles.css";

function TodoWithTimeout() {
  // Add your state variables here
  const [todoList, setTodoList] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Add your useEffect for cleanup here

  // Add your helper functions here (formatTime, handleAddTodo, etc.)
  function addTodo(todo) {
    if (!inputValue.trim()) return;
    setTodoList((prev) => [...prev, todo]);
    setInputValue("");
  }

  function deleteTodo(id) {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  }

  function startTimer(id) {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isRunning: !todo.isRunning } : todo
      )
    );
  }

  function resetTimer(id) {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, isRunning: false, time: 0 } : todo
      )
    );
  }

  useEffect(() => {
    let interval = setInterval(() => {
      setTodoList((prev) =>
        prev.map((todo) =>
          todo.isRunning ? { ...todo, time: todo.time + 1 } : todo
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  console.log(todoList);
  return (
    <div className="todo-container">
      <h2>Todo with Timer</h2>
      <div className="input-container">
        <input
          type="text"
          className="todo-input"
          data-testid="todo-input"
          placeholder="Enter todo"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button
          className="add-button"
          data-testid="add-button"
          onClick={() =>
            addTodo({
              id: todoList.length + 1,
              title: inputValue,
              time: 0,
              isRunning: false,
            })
          }
        >
          Add
        </button>
      </div>
      <ul className="todo-list">
        {/* Map through your todos here */}
        {todoList.map((todo) => {
          const { id, title, isRunning, time } = todo;
          return (
            <li data-testid="todo-item" className="todo-item" key={id}>
              <span className="todo-text">{title}</span>
              <div className="timer">{formatTime(time)}</div>
              <div className="button-group">
                <button
                  className="timer-button start"
                  onClick={() => startTimer(id)}
                >
                  {isRunning ? "Pause" : "Start"}
                </button>
                <button
                  className="timer-button reset"
                  onClick={() => resetTimer(id)}
                >
                  Reset
                </button>
                <button
                  className="delete-button"
                  onClick={() => deleteTodo(id)}
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoWithTimeout;
