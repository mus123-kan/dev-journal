import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  // 👤 Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark shadow-sm">
      <div className="container">

        {/* 🧑 Welcome text */}
        <span className="navbar-brand">
          Welcome, {user?.username || "User"}
        </span>

        {/* 🚀 App title (center feel) */}
        <span className="text-light fw-bold">
          Dev Journal
        </span>

        {/* 🚪 Logout button */}
        <button
          className="btn btn-danger btn-sm"
          onClick={logout}
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default Navbar;