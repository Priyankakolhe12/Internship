import { useState } from "react";
import "./Todo.css";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([
    { task: "Sample task", id: uuidv4(), isDone: false },
  ]);
  let [newTask, setNewTask] = useState("");
  let addTask = () => {
    setTodos((prev) => {
      return [...prev, { task: newTask, id: uuidv4(), isDone: false }];
    });
    setNewTask("");
  };
  let updateTodoValue = (event) => {
    setNewTask(event.target.value);
  };
  let deleteTask = (id) => {
    setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
  };
  let markAsDone = (id) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id == id) {
          return {
            ...todo,
            isDone: true,
          };
        } else {
          return todo;
        }
      }),
    );
  };
  let markAllDone = () => {
    setTodos((prev) =>
      prev.map((todo) => {
        return {
          ...todo,
          isDone: true,
        };
      }),
    );
  };
  let handleEdit = (id) => {
    const newTask = prompt("Edit the task:");
    if (newTask) {
      setTodos(
        todos.map((todos) =>
          todos.id == id ? { ...todos, task: newTask } : todos,
        ),
      );
    }
  };
  return (
    <div className="todo-container">
      <h2>Todo App</h2>
      <div className="input-group">
        <input
          placeholder="Add a task..."
          value={newTask}
          onChange={updateTodoValue}
        />
        <button onClick={addTask}>Add Task</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={todo.isDone ? { textDecoration: "line-through" } : {}}>
              {todo.task}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(todo.id)}>
              Delete
            </button>
            <button onClick={() => markAsDone(todo.id)}>Mark as done</button>
            <button onClick={() => handleEdit(todo.id)}>Edit</button>
          </li>
        ))}
      </ul>
      <button onClick={markAllDone}>Mark All as done</button>
    </div>
  );
}
