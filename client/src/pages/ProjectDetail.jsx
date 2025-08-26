import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [taskForm, setTaskForm] = useState({
    title: "",
    status: "todo",
    due_date: "",
  });

  const load = async () => {
    try {
      setLoading(true);
      const p = await api.getProject(id);
      setProject(p);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    load();
  }, [id]);

  const addTask = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...taskForm };
      if (!payload.due_date) delete payload.due_date;
      await api.createTask(id, payload);
      setTaskForm({ title: "", status: "todo", due_date: "" });
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  const updateTaskStatus = async (task, status) => {
    try {
      await api.updateTask(task.id, { status });
      load();
    } catch (e) {
      alert(e.message);
    }
  };
  const deleteTask = async (taskId) => {
    if (!confirm("Delete this task?")) return;
    try {
      await api.deleteTask(taskId);
      load();
    } catch (e) {
      alert(e.message);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!project) return <p className="error">{error || "Not found"}</p>;

  return (
    <div>
      <div className="row">
        <h1 style={{ margin: 0 }}>{project.name}</h1>
        <Link to={`/projects/${project.id}/edit`} className="button">
          Edit
        </Link>
      </div>
      {project.description && <p>{project.description}</p>}

      <section className="card">
        <h3>Create Task</h3>
        <form onSubmit={addTask}>
          <div className="form-row">
            <label>Title</label>
            <input
              className="input"
              value={taskForm.title}
              onChange={(e) =>
                setTaskForm({ ...taskForm, title: e.target.value })
              }
              required
              minLength={3}
              maxLength={160}
            />
          </div>
          <div className="form-row">
            <label>Status</label>
            <select
              className="select"
              value={taskForm.status}
              onChange={(e) =>
                setTaskForm({ ...taskForm, status: e.target.value })
              }
            >
              <option value="todo">Todo</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="form-row">
            <label>Due Date</label>
            <input
              className="input"
              type="date"
              value={taskForm.due_date}
              onChange={(e) =>
                setTaskForm({ ...taskForm, due_date: e.target.value })
              }
            />
          </div>
          <button className="button primary">Add Task</button>
        </form>
      </section>

      <section>
        <h3>Tasks</h3>
        {(!project.tasks || project.tasks.length === 0) && (
          <div className="card">
            <p>No tasks yet.</p>
          </div>
        )}
        {project.tasks?.map((t) => (
          <div key={t.id} className="card">
            <div className="row">
              <div>
                <strong>{t.title}</strong>{" "}
                <span className={`badge status-${t.status}`}>
                  {t.status.replace("_", " ")}
                </span>
                <br />
                {t.due_date && (
                  <small>
                    Due: {new Date(t.due_date).toLocaleDateString()}
                  </small>
                )}
              </div>
              <div>
                {t.status !== "todo" && (
                  <button
                    className="button"
                    onClick={() => updateTaskStatus(t, "todo")}
                  >
                    Set Todo
                  </button>
                )}{" "}
                {t.status !== "in_progress" && (
                  <button
                    className="button"
                    onClick={() => updateTaskStatus(t, "in_progress")}
                  >
                    Set In Progress
                  </button>
                )}{" "}
                {t.status !== "done" && (
                  <button
                    className="button"
                    onClick={() => updateTaskStatus(t, "done")}
                  >
                    Set Done
                  </button>
                )}{" "}
                <button
                  className="button danger"
                  onClick={() => deleteTask(t.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
