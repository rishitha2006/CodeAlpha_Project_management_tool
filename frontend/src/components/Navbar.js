import { Link, useNavigate } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <nav className="navbar">

      <h2>🚀 TaskFlow</h2>

      <div className="navLinks">

        <Link to="/dashboard">
          Dashboard
        </Link>

        <Link to="/notifications">
          Notifications
        </Link>

        <Link to="/analytics">
          Analytics
        </Link>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

        <button onClick={logout}>
          Logout
        </button>

      </div>

    </nav>

  );

}

export default Navbar;