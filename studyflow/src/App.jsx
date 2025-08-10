import React from "react";
import PomodoroTimer from "./components/PomodoroTimer";
import TaskPlanner from "./components/TaskPlanner";

function App() {
  return (
    <div className="app">
      <div className="header-text">Great things take time</div>
      <div className="main-container">
        <div className="glass-card">
          <PomodoroTimer />
        </div>
        <div className="glass-card">
          <TaskPlanner />
        </div>
      </div>
    </div>
  );
}

export default App;















