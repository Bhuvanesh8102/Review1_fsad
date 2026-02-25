import React from "react";
function TaskList({ tasks, setTasks }) {
  const updateStatus = (index, status) => {
    const newTasks = [...tasks];
    newTasks[index].status = status;
    setTasks(newTasks);
    localStorage.setItem("tasks", JSON.stringify(newTasks));
  };
  return (
    <div>
      <h4>Tasks</h4>
      {tasks.map((task, i) => (
        <div key={i} className="task">
          <span>{task.name}</span>
          <select
            value={task.status}
            onChange={(e) => updateStatus(i, e.target.value)}
          >
            <option>Not Started</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </div>
      ))}
    </div>
  );
}
export default TaskList;