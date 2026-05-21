import { useState } from "react";

function CreateProject() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const createProject = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/projects/create", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, description })
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <form onSubmit={createProject}>
      <input
        placeholder="Project Name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Create Project</button>
    </form>
  );
}

export default CreateProject;