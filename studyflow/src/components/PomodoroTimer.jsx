
import React, { useState, useEffect } from "react";

function PomodoroTimer() {
  const [time, setTime] = useState(25 * 60);
  const [mode, setMode] = useState("Work");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let t;
    if (running) t = setInterval(() => setTime(prev => (prev > 0 ? prev - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [running]);

  const format = secs => `${String(Math.floor(secs/60)).padStart(2,"0")}:${String(secs%60).padStart(2,"0")}`;
  const switchMode = m => {
    setMode(m);
    setTime({ Work: 25, Break: 5, "Long Break": 15 }[m] * 60);
    setRunning(false);
  };

  return (
    <div className="timer">
      <h2>{mode} Time</h2>
      <div className="time-display">{format(time)}</div>
      <div className="mode-buttons">
        {["Work", "Break", "Long Break"].map(m => (
          <button
            key={m}
            className={`mode-btn${mode === m ? " active" : ""}`}
            onClick={() => switchMode(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="control-buttons">
        <button onClick={() => setRunning(!running)}>
          {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => switchMode(mode)}>Reset</button>
      </div>
    </div>
  );
}

export default PomodoroTimer;











