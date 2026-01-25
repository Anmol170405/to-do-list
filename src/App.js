import React, { useState } from "react";
import TaskList from "./components/TaskList";
import AddTaskModal from "./components/AddTaskModal";
import Header from "./components/Header";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [searchText, setSearchText] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Add task
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Filtered tasks
  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(searchText.toLowerCase())
    )
    .filter((task) =>
      filterStatus === "all"
        ? true
        : filterStatus === "completed"
        ? task.completed
        : !task.completed
    );

  return (
    <div className={`app ${theme}`}>
      <Header
        openModal={() => setIsModalOpen(true)}
        theme={theme}
        setTheme={setTheme}
        searchText={searchText}
        setSearchText={setSearchText}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
      />

      <TaskList
        tasks={filteredTasks}
        toggleComplete={toggleComplete}
        deleteTask={deleteTask}
      />

      {isModalOpen && (
        <AddTaskModal
          closeModal={() => setIsModalOpen(false)}
          addTask={addTask}
        />
      )}

      {/* Footer signature */}
      <footer className="footer">
        Created by Anmol Rai, UID 23BAI70355
      </footer>
    </div>
  );
}

export default App;