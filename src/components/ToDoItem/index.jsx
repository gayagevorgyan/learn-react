import React from "react";
import "./ToDoItem.css";
function ToDoItem({ task, toggleComplete, deleteTask }) {
  return (
    <li className="todo-item">
      <span
        onClick={() => toggleComplete(task.id)}
        style={{
          textDecoration: task.complete ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {task.text}
      </span>

      <button onClick={() => deleteTask(task.id)}>❌</button>
    </li>
  );
}

export default ToDoItem;
