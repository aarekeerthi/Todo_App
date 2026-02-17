import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/todos",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get Todos (with optional filter)
export const getTodos = (completed) => {
  // No filter → get all
  if (completed === undefined || completed === null) {
    return API.get("");
  }

  // Ensure boolean is sent (not string)
  return API.get(`?completed=${completed === true}`);
};

// Create Todo
export const createTodo = (todo) => {
  return API.post("", todo);
};

// Update Todo
export const updateTodo = (id, todo) => {
  return API.put(`/${id}`, todo);
};

// Delete Todo
export const deleteTodo = (id) => {
  return API.delete(`/${id}`);
};
