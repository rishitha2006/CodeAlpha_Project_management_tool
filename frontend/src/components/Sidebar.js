import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="sidebar">

      <Link to="/dashboard">
        📁 Projects
      </Link>

      <Link to="/notifications">
        🔔 Notifications
      </Link>

      <Link to="/analytics">
        📊 Analytics
      </Link>

    </div>

  );

}

export default Sidebar;