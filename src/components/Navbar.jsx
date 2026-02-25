function Navbar() {
  const user = localStorage.getItem("user");
  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };
  return (
    <div className="navbar">
      <h3>Student Project LMS</h3>
      <div>
        <span className="user">👤 {user}</span>
        <button className="red-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
export default Navbar;