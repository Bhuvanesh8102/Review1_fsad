import { useState } from "react";
import Navbar from "../components/Navbar";
import Submission from "../components/Submission";
function StudentDashboard() {
  const [tasks, setTasks] = useState([
    { name: "Requirement Analysis", status: "Not Started" },
    { name: "UI Design", status: "In Progress" },
    { name: "Implementation", status: "Not Started" },
  ]);
  const updateStatus = (i, status) => {
    const updated = [...tasks];
    updated[i].status = status;
    setTasks(updated);
  };
  //  Go back to Login (bottom-right button)
  const goToLogin = () => {
    localStorage.clear();
    window.location.reload();
  };
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Student Dashboard</h2>
        <div className="hover-box">
          <h3>Tasks</h3>
          {tasks.map((t, i) => (
            <div className="task" key={i}>
              <span>{t.name}</span>
              <select
                value={t.status}
                onChange={(e) => updateStatus(i, e.target.value)}
              >
                <option>Not Started</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </div>
          ))}
        </div>
        <div className="hover-box">
          <Submission />
        </div>
      </div>
      {/*  Bottom-right Go Back to Login button */}
      <div className="back-login">
        <button className="red-btn" onClick={goToLogin}>
          Go back to Login
        </button>
      </div>
    </>
  );
}
export default StudentDashboard;