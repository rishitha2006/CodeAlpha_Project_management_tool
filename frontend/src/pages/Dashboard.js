import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // GET PROJECTS
  const fetchProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // CREATE PROJECT
  const createProject = async () => {
    try {
      await API.post("/projects", {
        title,
        description,
      });

      setTitle("");
      setDescription("");
      fetchProjects();
    } catch (err) {
      alert("Error creating project");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📁 My Projects</h1>

      {/* CREATE PROJECT BOX */}
      <div className="card" style={{ marginBottom: "20px" }}>
        <h3>Create New Project</h3>

        <input
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button onClick={createProject}>Create</button>
      </div>

      {/* PROJECT LIST */}
      <div style={{ display: "grid", gap: "15px" }}>
        {projects.map((p) => (
          <div
  key={p._id}
  className="card"
  onClick={() => navigate(`/project/${p._id}`)}
>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;