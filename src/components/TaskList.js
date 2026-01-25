import React from "react";
import Task from "./Task";

function TaskList({ tasks, toggleComplete, deleteTask }) {
  if (tasks.length === 0)
    return <p className="empty">No tasks found! Add one above.</p>;

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          deleteTask={deleteTask}
        />
      ))}
    </ul>
  );
}

export default TaskList;
