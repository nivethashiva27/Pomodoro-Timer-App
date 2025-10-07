import React, { useEffect, useState } from "react";
import "./App.css"; // we’ll add some styles later

const WORK_MIN = 25;
const BREAK_MIN = 5;

const pad = (n) => n.toString().padStart(2, "0");
const formatTime = (seconds) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${pad(m)}:${pad(s)}`;
};

export default function App() {
  const workDuration = Math.round(WORK_MIN * 60);
  const breakDuration = Math.round(BREAK_MIN * 60);

  const [mode, setMode] = useState("work");
  const [seconds, setSeconds] = useState(workDuration);
  const [isRunning, setIsRunning] = useState(false);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setMode("work");
    setSeconds(workDuration);
  };

  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            if (mode === "work") {
              setMode("break");
              return breakDuration;
            } else {
              setMode("work");
              return workDuration;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, mode, workDuration, breakDuration]);

  return (
    <div
      className="timer-container"
      style={{
        backgroundColor: mode === "work" ? "#f76c6c" : "#88d498",
        color: "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI, sans-serif",
        transition: "background 0.5s ease",
      }}
    >
      <h1>Pomodoro Timer</h1>
      <h2>{mode === "work" ? "Work Time" : "Break Time"}</h2>
      <div style={{ fontSize: "64px", margin: "20px" }}>
        {formatTime(seconds)}
      </div>
      <div>
        {!isRunning ? (
          <button className="btn" onClick={handleStart}>Start</button>
        ) : (
          <button className="btn" onClick={handlePause}>Pause</button>
        )}
        <button className="btn" onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}
