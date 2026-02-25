import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
function App() {
  const role = localStorage.getItem("role");
  if (!role) return <Login />;
  if (role === "student") return <StudentDashboard />;
  if (role === "teacher") return <TeacherDashboard />;
  return <Login />;
}
export default App;