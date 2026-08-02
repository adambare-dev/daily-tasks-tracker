import { useState } from "react";
import "./Tracker.css";
import {
  FaEdit,
  FaTrashAlt,
  FaTimes,
  FaRegSave,
  FaSearch,
} from "react-icons/fa";

function Tracker() {
  const [tasks, setTaks] = useState([
    {
      id: 1,
      txt: "react js",
      completed: false,
      addedAt: new Date().toLocaleTimeString("en-us", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    },
    {
      id: 2,
      txt: "node js",
      completed: true,
      addedAt: new Date().toLocaleTimeString("en-us", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    },
    {
      id: 3,
      txt: "express js",
      completed: false,
      addedAt: new Date().toLocaleTimeString("en-us", {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }),
    },
  ]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  function editItem(id) {
    const item = tasks.find((t) => t.id === id);
    setEditId(id);
    setEditText(item.txt);
  }
  //status
  const total = tasks.length;
  const pending = tasks.filter((t) => !t.completed).length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  function updateTasks() {
    const updatedTasks = tasks.map((task) => {
      return task.id === editId ? { ...task, txt: editText } : task;
    });
    setTaks(updatedTasks);
    setEditText("");
    setEditId(null);
  }

  function addtask() {
    if (input.trim() === "") return;
    const formatedDate = new Date().toLocaleTimeString("en-us", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
    const newTask = {
      id: Date.now(),
      txt: input,
      completed: false,
      addedAt: formatedDate,
    };
    setTaks((prev) => [...prev, newTask]);
    setInput("");
  }
  function hundleKeydown(e) {
    if (e.key === "Enter") {
      addtask();
    }
  }
  function deleteTask(id) {
    const deletedTaks = tasks.filter((t) => t.id !== id);
    setTaks(deletedTaks);
  }

  function togleTask(id) {
    const selectedTask = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTaks(selectedTask);
  }

  const [search, setSearch] = useState("");
  const filteredTasks = tasks.filter((task) => {
    return task.txt.toLowerCase().includes(search.toLowerCase());
  });
  return (
    <div className="task-container">
      {/* ----------------------header */}
      <header className="app-header">
        <h1>Your daily tasks</h1>
        <p>Create, edit, search and track your daily tasks</p>
      </header>

      <main>
        {/*=============== task input-section */}
        <section className="task-input">
          <article className="search-task-con">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="search task"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </article>

          <article className="add-task-box">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={hundleKeydown}
              placeholder="enter task here"
            />
            <button onClick={addtask} className="add-btn">
              add task
            </button>
          </article>
        </section>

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
                        title="save"
                      >
                        save
                      </FaRegSave>
                      <FaTimes
                        onClick={() => setEditId(null)}
                        className="cancel-btn"
                        title="cancel"
                      >
                        cancel
                      </FaTimes>
                    </section>
                  ) : (
                    <div className="task-card">
                      <article>
                        <p
                          className="task-text"
                          title={`task status: ${task.completed ? "completed" : "Pending"}`}
                        >
                          {task.txt}
                        </p>
                        <small style={{ marginRight: "1.5rem" }}>
                          added at: {task.addedAt}
                        </small>
                      </article>

                      <FaEdit
                        onClick={() => editItem(task.id)}
                        className="edit-btn"
                        title={`edit ${task.txt}`}
                      >
                        edit
                      </FaEdit>
                      <input
                        type="checkbox"
                        onChange={() => togleTask(task.id)}
                        title={task.completed ? "mark undone" : "mark complite"}
                      />
                      <FaTrashAlt
                        onClick={() => deleteTask(task.id)}
                        className="delete-btn"
                        title={`do you want to delete ${task.txt}`}
                      >
                        delete
                      </FaTrashAlt>
                    </div>
                  )}
                </li>
              ))
            ) : (
              <p style={{ textAlign: "center", fontSize: "1.1rem" }}>
                No tasks
              </p>
            )}
          </ul>
          <div className="tasks-status">
            <p className="task-state total">Total: {total}</p>
            <p className="task-state pending">Pending: {pending}</p>
            <p className="task-state completed">completed: {completedTasks}</p>
          </div>

          {/* congartulation message */}
          <p className="congratulate-msg">
            {completedTasks === total &&
              total > 0 &&
              "🎉🎉 congartulation you have completed all your tasks"}
          </p>
          <button
            className="clear-all-btn"
            onClick={() => setTaks([])}
            title="are you sure you want to clear all your tasks❗"
          >
            Clear all task
          </button>
        </section>
      </main>
    </div>
  );
}

export default Tracker;
