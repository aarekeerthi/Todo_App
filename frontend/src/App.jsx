import { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "./api";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState(undefined); // true | false | undefined
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({ title: "", description: "" });
  const [loading, setLoading] = useState(false);

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      setLoading(true);
      console.log("Filter value:", filter, typeof filter);

      const res = await getTodos(filter);
      setTodos(res.data);
    } catch (err) {
      console.error("Error fetching todos:", err);
    } finally {
      setLoading(false);
    }
  };

  // Load when filter changes
  useEffect(() => {
    fetchTodos();
  }, [filter]);

  // Add Todo
  const handleAdd = async () => {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      await createTodo({ title, description });
      setTitle("");
      setDescription("");
      fetchTodos();
    } catch (err) {
      console.error("Error adding todo:", err);
    }
  };

  // Toggle Complete
  const toggleComplete = async (todo) => {
    try {
      await updateTodo(todo.id, {
        ...todo,
        completed: !todo.completed,
      });
      fetchTodos();
    } catch (err) {
      console.error("Error updating todo:", err);
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this todo?")) return;

    try {
      await deleteTodo(id);
      fetchTodos();
    } catch (err) {
      console.error("Error deleting todo:", err);
    }
  };

  // Start Edit
  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditData({
      title: todo.title,
      description: todo.description,
    });
  };

  // Save Edit
  const saveEdit = async (todo) => {
    if (!editData.title.trim()) {
      alert("Title cannot be empty");
      return;
    }

    try {
      await updateTodo(todo.id, {
        ...todo,
        title: editData.title,
        description: editData.description,
      });
      setEditingId(null);
      fetchTodos();
    } catch (err) {
      console.error("Error saving todo:", err);
    }
  };

  return (
    <div className="app-container">
      <h2>Todo App</h2>

      {/* Add Todo */}
      <input
        className="input"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="input"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="primary" onClick={handleAdd}>
        Add Todo
      </button>

      <hr />

      {/* Filters */}
<div className="filters">
  <button
    className={`secondary ${filter === undefined ? "active" : ""}`}
    onClick={() => setFilter(undefined)}
  >
    All
  </button>

  <button
    className={`secondary ${filter === true ? "active" : ""}`}
    onClick={() => setFilter(true)}
  >
    Completed
  </button>

  <button
    className={`secondary ${filter === false ? "active" : ""}`}
    onClick={() => setFilter(false)}
  >
    Pending
  </button>
</div>

      {/* Loading */}
      {loading && <p className="loading">Loading...</p>}

      {/* Empty State */}
      {!loading && todos.length === 0 && (
        <p className="loading">No todos found</p>
      )}
      {/* Todo List */}
{!loading &&
  todos
    .filter((todo) => {
      if (filter === undefined) return true;
      return todo.completed === filter;
    })
    .map((todo) => (
      <div key={todo.id} className="todo-card">
        {editingId === todo.id ? (
          <>
            <input
              className="input"
              value={editData.title}
              onChange={(e) =>
                setEditData({ ...editData, title: e.target.value })
              }
            />
            <input
              className="input"
              value={editData.description}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  description: e.target.value,
                })
              }
            />
            <button
              className="primary small"
              onClick={() => saveEdit(todo)}
            >
              Save
            </button>
            <button
              className="secondary small"
              onClick={() => setEditingId(null)}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            {/* No strike-through */}
            <div className="todo-title">
              {todo.title}
            </div>
            <div>{todo.description}</div>

            <div className="todo-actions">
              <button
                className="secondary small"
                onClick={() => toggleComplete(todo)}
              >
                {todo.completed
                  ? "Mark Pending"
                  : "Mark Completed"}
              </button>
              <button
                className="secondary small"
                onClick={() => startEdit(todo)}
              >
                Edit
              </button>
              <button
                className="danger small"
                onClick={() => handleDelete(todo.id)}
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
    ))}
    </div>
  );
}

export default App;
