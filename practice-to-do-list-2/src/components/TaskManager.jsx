import { useState } from "react";
import styles from "./TaskManager.module.css";

const TaskManager = () => {
  const [selectedTask, setSelectedTask] = useState(0);

  const tasks = [
    {
      id: 1,
      title: "Submit Documents",
      description: "Make sure to submit all the necessary docum.....",
      priority: "Extreme",
      status: "Not Started",
      createdOn: "20/06/2023",
      priorityColor: "#ff4757",
      thumbnail: "📄",
      fullDescription: "Review the list of documents required for submission and ensure all necessary documents are ready. Organize the documents accordingly and scan them if physical copies need to be submitted digitally. Rename the scanned files appropriately for easy identification and verify the accepted file formats. Upload the documents securely to the designated platform, double-check for accuracy, and obtain confirmation of successful submission. Follow up if necessary to ensure proper processing.",
      objective: "To submit required documents for something important",
      additionalNotes: [
        "Ensure that the documents are authentic and up-to-date.",
        "Maintain confidentiality and security of sensitive information during the submission process.",
        "If there are specific guidelines or deadlines for submission, adhere to them diligently."
      ],
      deadline: "End of Day"
    },
    {
      id: 2,
      title: "Complete assignments",
      description: "The assignments must be completed to pass final year....",
      priority: "Moderate",
      status: "In Progress",
      createdOn: "20/06/2023",
      priorityColor: "#3742fa",
      thumbnail: "💻",
      fullDescription: "Complete all pending assignments for the final year. Review requirements and deadlines for each assignment. Research and gather necessary information. Write and revise content according to guidelines. Submit assignments before deadlines.",
      objective: "To complete all pending assignments for final year",
      additionalNotes: [
        "Follow the assignment guidelines strictly.",
        "Ensure proper citations and references.",
        "Submit before the deadline to avoid penalties."
      ],
      deadline: "Next Week"
    }
  ];

  const handleTaskSelect = (taskId) => {
    setSelectedTask(taskId);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "Extreme":
        return "#ff4757";
      case "High":
        return "#ff6b6b";
      case "Moderate":
        return "#3742fa";
      case "Low":
        return "#2ed573";
      default:
        return "#747d8c";
    }
  };

  return (
    <div className={styles.taskManager}>
      <div className={styles.container}>
        {/* Left Column - My Tasks */}
        <div className={styles.leftColumn}>
          <h2 className={styles.sectionTitle}>My Tasks</h2>
          <div className={styles.taskList}>
            {tasks.map((task) => (
              <div
                key={task.id}
                className={`${styles.taskCard} ${
                  selectedTask === task.id ? styles.selected : ""
                }`}
                onClick={() => handleTaskSelect(task.id)}
              >
                <div className={styles.taskHeader}>
                  <div
                    className={styles.priorityIndicator}
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  ></div>
                  <h3 className={styles.taskTitle}>{task.title}</h3>
                </div>
                <p className={styles.taskDescription}>{task.description}</p>
                <div className={styles.taskMeta}>
                  <span className={styles.metaItem}>
                    Priority: <strong>{task.priority}</strong>
                  </span>
                  <span className={styles.metaItem}>
                    Status: <strong>{task.status}</strong>
                  </span>
                  <span className={styles.metaItem}>
                    Created on: <strong>{task.createdOn}</strong>
                  </span>
                </div>
                <div className={styles.taskThumbnail}>{task.thumbnail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Task Details */}
        <div className={styles.rightColumn}>
          {selectedTask > 0 ? (
            <div className={styles.taskDetails}>
              <div className={styles.taskHeader}>
                <h2 className={styles.detailTitle}>
                  {tasks[selectedTask - 1].title}
                </h2>
                <div className={styles.detailMeta}>
                  <span className={styles.metaItem}>
                    Priority: <strong>{tasks[selectedTask - 1].priority}</strong>
                  </span>
                  <span className={styles.metaItem}>
                    Status: <strong>{tasks[selectedTask - 1].status}</strong>
                  </span>
                  <span className={styles.metaItem}>
                    Created on: <strong>{tasks[selectedTask - 1].createdOn}</strong>
                  </span>
                </div>
              </div>

              <div className={styles.taskImage}>
                {tasks[selectedTask - 1].thumbnail}
              </div>

              <div className={styles.taskContent}>
                <div className={styles.contentSection}>
                  <h3>Task Title</h3>
                  <p>{tasks[selectedTask - 1].title}</p>
                </div>

                <div className={styles.contentSection}>
                  <h3>Objective</h3>
                  <p>{tasks[selectedTask - 1].objective}</p>
                </div>

                <div className={styles.contentSection}>
                  <h3>Task Description</h3>
                  <p>{tasks[selectedTask - 1].fullDescription}</p>
                </div>

                <div className={styles.contentSection}>
                  <h3>Additional Notes</h3>
                  <ul>
                    {tasks[selectedTask - 1].additionalNotes.map((note, index) => (
                      <li key={index}>{note}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.contentSection}>
                  <h3>Deadline for Submission</h3>
                  <p>{tasks[selectedTask - 1].deadline}</p>
                </div>
              </div>

              <div className={styles.taskActions}>
                <button className={styles.actionButton}>
                  <span>🗑️</span>
                </button>
                <button className={styles.actionButton}>
                  <span>✏️</span>
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.noSelection}>
              <h3>Select a task to view details</h3>
              <p>Click on any task from the left panel to see its full details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
