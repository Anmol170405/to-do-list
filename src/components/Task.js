import React from "react";

function Task({ task, toggleComplete, deleteTask }) {
  return (
    <li className={`task ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
        title="Mark as completed"
      />
      <span className="title">{task.title}</span>
      <span className={`priority ${task.priority.toLowerCase()}`}>
        {task.priority}
      </span>
      <button onClick={() => deleteTask(task.id)}>Delete</button>
    </li>
  );
}

export default Task;
