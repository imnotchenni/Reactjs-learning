import { useState, useRef } from "react";
import ResultModel from "./ResultModel";
import styles from "./TimeStopper.module.css";

export default function TimeStopper({ title, targetTime }) {
  const [timeLeft, setTimeLeft] = useState(targetTime);
  const [isRunning, setIsRunning] = useState(false);
  const [stopTime, setStopTime] = useState(null);
  const timerRef = useRef(null);
  const dialogRef = useRef(null);

  function handleStart() {
    if (isRunning) return;
    setIsRunning(true);
    setTimeLeft(targetTime);

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timerRef.current);
          setIsRunning(false);
          setStopTime(0);
          dialogRef.current.open();
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);
  }

  function handleStop() {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setStopTime(timeLeft);
    dialogRef.current.open();
  }

  return (
    <div className={styles.card}>
      <h3 className={styles.levelTitle}>{title}</h3>
      <p className={styles.timerText}>{timeLeft.toFixed(1)} second</p>

      {!isRunning && (
        <button className={styles.startBtn} onClick={handleStart}>
          Start
        </button>
      )}
      {isRunning && (
        <button className={styles.stopBtn} onClick={handleStop}>
          Stop
        </button>
      )}

      <p className={styles.status}>
        {isRunning ? "Timer running..." : "Timer inactive"}
      </p>

      <ResultModel
        ref={dialogRef}
        result={stopTime === 0 ? "YOU LOST" : "YOU STOPPED"}
        targetTime={targetTime}
        stopTime={stopTime?.toFixed(1)}
      />
    </div>
  );
}
