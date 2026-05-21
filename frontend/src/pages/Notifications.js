import { useEffect, useState } from "react";
import API from "../services/api";

function Notifications() {

  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {

    try {

      const res = await API.get("/notifications");

      setNotifications(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchNotifications();

  }, []);

  return (

    <div style={{ padding: "20px" }}>

      <h1>🔔 Notifications</h1>

      {notifications.map((n) => (

        <div
          key={n._id}
          className="card"
        >

          <p>{n.message}</p>

          <small>
            {new Date(n.createdAt).toLocaleString()}
          </small>

        </div>

      ))}

    </div>

  );

}

export default Notifications;