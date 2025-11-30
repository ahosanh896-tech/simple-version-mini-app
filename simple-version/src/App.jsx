import React, { useState, useRef, useEffect } from "react";
import "./App.css";

// Simple Vite + React Todo App (uses external CSS in App.css)
export function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem("todos_v1");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  });
  const [newText, setNewText] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem("todos_v1", JSON.stringify(todos));
    } catch (e) {}
  }, [todos]);

  const uid = () =>
    Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  function addTodo(e) {
    e.preventDefault();
    const v = newText.trim();
    if (!v) return;
    setTodos([{ id: uid(), text: v, done: false }, ...todos]);
    setNewText("");
    inputRef.current?.focus();
  }

  function toggleDone(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Simple Todo (Vite + React)</h1>
      </header>

      <form onSubmit={addTodo} className="add-form">
        <input
          ref={inputRef}
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New todo"
          className="new-todo-input"
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

      <ul className="todo-list">
        {todos.length === 0 && <li className="empty">No todos yet.</li>}
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <label className="todo-label">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleDone(todo.id)}
              />
              <span className={todo.done ? "todo-text done" : "todo-text"}>
                {todo.text}
              </span>
            </label>

            <button
              className="remove-btn"
              onClick={() => removeTodo(todo.id)}
              aria-label={`Remove ${todo.text}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <p className="tip">
        Tip: Type a task and press Enter or Add — the new todo is added to state
        and immediately shown above.
      </p>
    </div>
  );
}
