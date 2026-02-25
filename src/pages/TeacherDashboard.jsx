import Navbar from "../components/Navbar";
function TeacherDashboard() {
  const submission = JSON.parse(localStorage.getItem("submission"));
  //  Go back to Login (bottom-right button)
  const goToLogin = () => {
    localStorage.clear();
    window.location.reload();
  };
  return (
    <>
      <Navbar />
      <div className="container">
        <h2>Teacher Dashboard</h2>
        <div className="hover-box">
          <h3>FSAD Group Project</h3>
          <p>Web-based Student Project Management</p>
          <p>
            <b>Deadline:</b> 30-03-2026
          </p>
          <progress value="65" max="100"></progress>
          <p>65% Completed</p>
        </div>
        <div className="hover-box">
          <h3>Final Submission</h3>
          {submission ? (
            <>
              <p>
                <b>Student:</b> {submission.user}
              </p>
              <p>
                <b>File:</b> {submission.file}
              </p>
            </>
          ) : (
            <p>No submission yet</p>
          )}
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
export default TeacherDashboard;