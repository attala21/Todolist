import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEdit, FaTrashAlt, FaPlus } from "react-icons/fa";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, task: "Go to gym", priority: "High", status: "To Do" },
    { id: 2, task: "Read a book", priority: "Low", status: "Done" },
    { id: 3, task: "Go to market", priority: "Medium", status: "In Progress" },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    const newItem = {
      id: Date.now(),
      task: newTask,
      priority: "Medium",
      status: "To Do",
    };
    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              status:
                t.status === "To Do"
                  ? "In Progress"
                  : t.status === "In Progress"
                  ? "Done"
                  : "To Do",
            }
          : t
      )
    );
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Task List</h2>
        <div className="d-flex">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Tambah tugas..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button className="btn btn-primary d-flex align-items-center" onClick={addTask}>
            <FaPlus className="me-1" /> Add Task
          </button>
        </div>
      </div>

      {tasks.map((t) => (
        <div key={t.id} className="task-card shadow-sm mb-3 p-3 rounded-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <small className="text-muted d-block">Task</small>
              <h5 className="mb-1">{t.task}</h5>
              <small className="text-muted">
                Priority:{" "}
                <span
                  className={`fw-bold ${
                    t.priority === "High"
                      ? "text-danger"
                      : t.priority === "Medium"
                      ? "text-warning"
                      : "text-success"
                  }`}
                >
                  {t.priority}
                </span>
              </small>
            </div>
            <div className="d-flex align-items-center gap-3">
              <span
                className={`badge rounded-pill ${
                  t.status === "To Do"
                    ? "bg-secondary"
                    : t.status === "In Progress"
                    ? "bg-info"
                    : "bg-success"
                }`}
                style={{ width: "90px" }}
              >
                {t.status}
              </span>
              <button
                className="btn btn-outline-primary btn-sm"
                onClick={() => toggleStatus(t.id)}
              >
                🔁
              </button>
              <button className="btn btn-outline-warning btn-sm">
                <FaEdit />
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteTask(t.id)}
              >
                <FaTrashAlt />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;