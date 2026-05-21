import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProjectBoard from "./pages/ProjectBoard";
import Notifications from "./pages/Notifications";
import Analytics from "./pages/Analytics";
import CreateProject from "./CreateProject";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { useState } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (

    <BrowserRouter>

      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

     <div className={darkMode ? "dark layout" : "light layout"}>

        <Sidebar />

        <div className="mainContent">

          <Routes>

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/"
              element={<Signup />}
            />

            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            <Route
              path="/project/:id"
              element={<ProjectBoard />}
            />

            <Route
              path="/notifications"
              element={<Notifications />}
            />

            <Route
              path="/analytics"
              element={<Analytics />}
            />
            <Route path="/create" element={<CreateProject />} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  );

}

export default App;