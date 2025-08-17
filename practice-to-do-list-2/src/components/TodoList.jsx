import { useState } from "react";
import styles from "./TodoList.module.css";

const TodoList = () => {
  const [tasks, setTasks] = useState(["This is a task"]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, newTask.trim()]);
      setNewTask("");
    }
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className={styles.todoList}>
      <div className={styles.inputSection}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter a new task..."
          className={styles.taskInput}
        />
        <button onClick={addTask} className={styles.addButton}>
          Add task
        </button>
      </div>

      <div className={styles.tasksContainer}>
        {tasks.map((task, index) => (
          <div key={index} className={styles.taskItem}>
            <span className={styles.taskText}>{task}</span>
            <button
              onClick={() => deleteTask(index)}
              className={styles.deleteButton}
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;
