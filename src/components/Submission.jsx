import { useState } from "react";
function Submission() {
  const [file, setFile] = useState("");
  const submitProject = () => {
    const user = localStorage.getItem("user");
    localStorage.setItem(
      "submission",
      JSON.stringify({ user, file })
    );
    alert("Project submitted successfully!");
  };
  return (
    <>
      <h3>Submit Project</h3>
      <input type="file" onChange={(e) => setFile(e.target.files[0].name)} />
      <button className="red-btn" onClick={submitProject}>
        Submit
      </button>
    </>
  );
}
export default Submission;