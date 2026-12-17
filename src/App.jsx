
import { useReducer, useState, useEffect } from "react";
import { todoReducer } from "./todoReducer";
import "./App.css";

// Load todos from localStorage
function init() {
  try {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    return [];
  }
}

function App() {

  // Manage todos
  const [todos, dispatch] = useReducer(todoReducer, [], init);

  // Store input value
  const [input, setInput] = useState("");

  // Store selected filter
  const [filter, setFilter] = useState("All");

  // Save todos whenever they change
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Add a new todo
  function handleAdd(e) {
    e.preventDefault();

    if (input.trim() === "") {
      return;
    }

    const newTodo = {
      id: crypto.randomUUID(),
      text: input.trim(),
      done: false,
      createdAt: new Date().toISOString()
    };

    dispatch({
      type: "ADD",
      payload: newTodo
    });

    setInput("");
  }

  // Complete or uncomplete a todo
  function handleToggle(id) {
    dispatch({
      type: "TOGGLE",
      payload: id
    });
  }

  // Delete a todo
  function handleDelete(id) {
    dispatch({
      type: "DELETE",
      payload: id
    });
  }

  // Edit a todo
  function handleEdit(todo) {
    const updatedText = prompt("Edit your task:", todo.text);

    if (updatedText === null || updatedText.trim() === "") {
      return;
    }

    dispatch({
      type: "EDIT",
      payload: {
        id: todo.id,
        text: updatedText.trim()
      }
    });
  }

  // Clear completed todos
  function handleClearCompleted() {
    dispatch({
      type: "CLEAR_DONE"
    });
  }

  // Filter todos
  const filteredTodos = todos.filter((todo) => {
    if (filter === "Active") {
      return !todo.done;
    }

    if (filter === "Completed") {
      return todo.done;
    }

    return true;
  });

  // Count remaining todos
  const remainingTodos = todos.filter(
    (todo) => !todo.done
  ).length;

  return (
    <div className="app">

      <h1>My Todo App</h1>
      <p>Manage your daily tasks</p>

      {/* Add Todo Form */}
      <form onSubmit={handleAdd} className="todo-form">

        <input
          type="text"
          placeholder="Enter your task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button type="submit">Add Task</button>

      </form>

      {/* Filter Buttons */}
      <div className="filters">

        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button onClick={() => setFilter("Active")}>
          Active
        </button>

        <button onClick={() => setFilter("Completed")}>
          Completed
        </button>

      </div>

      {/* Remaining Tasks */}
      <p className="counter">
        {remainingTodos} items left
      </p>

      {/* Clear Completed */}
      <button
        onClick={handleClearCompleted}
        disabled={!todos.some((todo) => todo.done)}
      >
        Clear Completed
      </button>

      {/* Todo List */}
      <div className="todo-list">

        {filteredTodos.length === 0 ? (
          <p>No tasks found.</p>
        ) : (
          filteredTodos.map((todo) => (

            <div className="todo-item" key={todo.id}>

              <span
                className={todo.done ? "completed" : ""}
                onClick={() => handleToggle(todo.id)}
              >
                {todo.text}
              </span>

              <div className="actions">

                <button onClick={() => handleEdit(todo)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(todo.id)}>
                  Delete
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default App;
