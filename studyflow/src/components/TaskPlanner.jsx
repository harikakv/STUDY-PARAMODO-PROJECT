import React, { useState } from "react";
import { FaTrash, FaPlus } from "react-icons/fa";

function TaskPlanner() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const add = () => {
    if (input.trim()) {
      setTasks([...tasks, { text: input, completed: false }]);
      setInput("");
    }
  };

  const toggle = i => {
    const arr = [...tasks];
    arr[i].completed = !arr[i].completed;
    setTasks(arr);
  };

  const remove = i => setTasks(tasks.filter((_, idx) => idx !== i));

  return (
    <div className="task-planner">
      <h2>Task Planner</h2>
      <div className="task-input">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && add()}
        />
        <FaPlus className="add-icon" onClick={add} />
      </div>
      <ul className="task-list">
        {tasks.map((t, i) => (
          <li key={i}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => toggle(i)}
            />
            <span style={{ textDecoration: t.completed ? "line-through" : "none" }}>
              {t.text}
            </span>
            <FaTrash className="delete-icon" onClick={() => remove(i)} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskPlanner;

















