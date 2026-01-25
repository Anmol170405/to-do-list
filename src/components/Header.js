import React from "react";

function Header({
  openModal,
  theme,
  setTheme,
  searchText,
  setSearchText,
  filterStatus,
  setFilterStatus,
}) {
  return (
    <header className="header">
      <h1>To-Do SPA</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="incomplete">Incomplete</option>
        </select>
        <button onClick={openModal}>Add Task</button>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>
    </header>
  );
}

export default Header;
