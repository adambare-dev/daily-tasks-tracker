import { useState, useEffect } from "react";
import "./index.css";
import {
  FaEdit,
  FaTrashAlt,
  FaTimes,
  FaRegSave,
  FaSearch,
  FaSun,
  FaMoon,
} from "react-icons/fa";

function NewTracker() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      txt: "react js",
      completed: false,
      addedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
    {
      id: 2,
      txt: "node js",
      completed: true,
      addedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
    {
      id: 3,
      txt: "express js",
      completed: false,
      addedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);

  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [search, setSearch] = useState("");

  // Dark mode state with LocalStorage persistence
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Task Status Counters
  const total = tasks.length;
  const pending = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  function editItem(id) {
    const item = tasks.find((t) => t.id === id);
    setEditId(id);
    setEditText(item.txt);
  }

  function updateTasks() {
    const updatedTasks = tasks.map((task) =>
      task.id === editId ? { ...task, txt: editText } : task,
    );
    setTasks(updatedTasks);
    setEditText("");
    setEditId(null);
  }

  function addTask() {
    if (input.trim() === "") return;
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const newTask = {
      id: Date.now(),
      txt: input,
      completed: false,
      addedAt: formattedDate,
    };
    setTasks((prev) => [...prev, newTask]);
    setInput("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      addTask();
    }
  }

  function deleteTask(id) {
    const remainingTasks = tasks.filter((t) => t.id !== id);
    setTasks(remainingTasks);
  }

  function toggleTask(id) {
    const selectedTask = tasks.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t,
    );
    setTasks(selectedTask);
  }

  const filteredTasks = tasks.filter((task) =>
    task.txt.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className={`task-container ${darkMode ? "dark-mode" : ""}`}>
      {/* ---------------------- Header */}
      <header className="app-header">
        <div className="header-top">
          <h1>Your daily tasks</h1>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
        <p>Create, edit, search and track your daily tasks</p>
      </header>

      <main>
        {/* =============== Input & Search Section */}
        <section className="task-input">
          <article className="search-task-con">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </article>

          <article className="add-task-box">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter task here..."
            />
            <button onClick={addTask} className="add-btn">
              Add Task
            </button>
          </article>
        </section>

        {/* =============== Task List Section */}
        <section className="task-list-con">
          <ul>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <li key={task.id} className={task.completed ? "completed" : ""}>
                  {editId === task.id ? (
                    <section className="edit-sect">
                      <input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && updateTasks()}
                        className="edit-input"
                      />
                      <FaRegSave
                        onClick={updateTasks}
                        className="save-btn"
                        title="Save"
                      />
                      <FaTimes
                        onClick={() => setEditId(null)}
                        className="cancel-btn"
                        title="Cancel"
                      />
                    </section>
                  ) : (
                    <div className="task-card">
                      <div className="task-details">
                        <article></article>
                        <p
                          className="task-text"
                          title={`Task status: ${
                            task.completed ? "Completed" : "Pending"
                          }`}
                        >
                          {task.txt}
                        </p>
                        <small className="task-date">
                          Added: {task.addedAt}
                        </small>
                      </div>
                      <div className="task-actions">
                        <FaEdit
                          onClick={() => editItem(task.id)}
                          className="edit-btn"
                          title={`Edit ${task.txt}`}
                        />
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(task.id)}
                          title={
                            task.completed ? "Mark undone" : "Mark complete"
                          }
                          className="toggle-input"
                        />
                        <FaTrashAlt
                          onClick={() => deleteTask(task.id)}
                          className="delete-btn"
                          title={`Delete ${task.txt}`}
                        />
                      </div>
                    </div>
                  )}
                </li>
              ))
            ) : (
              <p className="no-tasks">No tasks found</p>
            )}
          </ul>

          <div className="tasks-status">
            <p className="task-state total">Total: {total}</p>
            <p className="task-state pending">Pending: {pending}</p>
            <p className="task-state completed">Completed: {completedTasks}</p>
          </div>

          {/* Congratulation Message */}
          <p className="congratulate-msg">
            {completedTasks === total &&
              total > 0 &&
              "🎉🎉 Congratulations! You have completed all your tasks!"}
          </p>

          <button
            className="clear-all-btn"
            onClick={() => setTasks([])}
            title="Clear all tasks"
          >
            Clear All Tasks
          </button>
        </section>
      </main>
    </div>
  );
}

export default NewTracker;
