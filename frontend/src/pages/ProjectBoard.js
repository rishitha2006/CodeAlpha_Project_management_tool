import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import socket from "../socket";
import TaskModal from "../components/TaskModal";

import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

function ProjectBoard() {
  const { id } = useParams();
const [tasks, setTasks] = useState([]);
const [title, setTitle] = useState("");
const [selectedTask, setSelectedTask] = useState(null);
const [priority, setPriority] = useState("Medium");

const [deadline, setDeadline] = useState("");

  // GET TASKS
  const fetchTasks = async () => {
    const res = await API.get(`/tasks/${id}`);
    setTasks(res.data);
  };

  const createTask = async () => {
  if (!title) return;

  try {
    await API.post("/tasks", {
  title,
  projectId: id,
  priority,
  deadline,
});

    // REAL-TIME UPDATE
    socket.emit("taskCreated", {
      projectId: id,
    });

    setTitle("");
    fetchTasks();

  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
  fetchTasks();

  socket.emit("joinProject", id);

  socket.on("taskCreated", () => {
    fetchTasks();
  });

  socket.on("taskUpdated", () => {
    fetchTasks();
  });

  return () => {
    socket.off("taskCreated");
    socket.off("taskUpdated");
  };
}, [id]);

  // UPDATE STATUS
  const updateStatus = async (taskId, status) => {
    await API.put(`/tasks/${taskId}`, { status });
  };

  // HANDLE DRAG END
  const onDragEnd = async (result) => {
  const { destination, draggableId } = result;

  // if dropped outside column
  if (!destination) return;

  // new column status
  const newStatus = destination.droppableId;

  try {
    // update task status in backend
    await API.put(`/tasks/${draggableId}`, {
      status: newStatus,
    });

    // SEND REAL-TIME UPDATE
    socket.emit("taskUpdated", {
      projectId: id,
    });

    // refresh tasks
    fetchTasks();

  } catch (err) {
    console.log(err);
  }
};
  // FILTER TASKS
  const todo = tasks.filter((t) => t.status === "todo");
  const inProgress = tasks.filter((t) => t.status === "in-progress");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <div style={{ padding: "20px" }}>
      <h1>📌 Project Board (Drag & Drop)</h1>
      <div className="card" style={{ marginBottom: "20px" }}>
  <input
    placeholder="Enter task title"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />
  <select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
>

  <option value="High">
    High
  </option>

  <option value="Medium">
    Medium
  </option>

  <option value="Low">
    Low
  </option>

</select>

<input
  type="date"
  value={deadline}
  onChange={(e) =>
    setDeadline(e.target.value)
  }
/>

  <button onClick={createTask}>
    Add Task
  </button>
</div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div style={{ display: "flex", gap: "20px" }}>

          {/* TODO */}
          <Droppable droppableId="todo">
            {(provided) => (
              <div
                className="card"
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{ flex: 1, minHeight: "400px" }}
              >
                <h3>📝 To Do</h3>

                {todo.map((t, index) => (
                  <Draggable
                    key={t._id}
                    draggableId={t._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        className="card"
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                       <div onClick={() => setSelectedTask(t)}>
  <h4>{t.title}</h4>

<p>🔥 {t.priority}</p>

<p>
  📅 {
    t.deadline
      ? new Date(t.deadline)
          .toLocaleDateString()
      : "No deadline"
  }
</p>
</div>
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>

          {/* IN PROGRESS */}
          <Droppable droppableId="in-progress">
            {(provided) => (
              <div
                className="card"
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{ flex: 1, minHeight: "400px" }}
              >
                <h3>🚧 In Progress</h3>

                {inProgress.map((t, index) => (
                  <Draggable
                    key={t._id}
                    draggableId={t._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        className="card"
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        {t.title}
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>

          {/* DONE */}
          <Droppable droppableId="done">
            {(provided) => (
              <div
                className="card"
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{ flex: 1, minHeight: "400px" }}
              >
                <h3>✅ Done</h3>

                {done.map((t, index) => (
                  <Draggable
                    key={t._id}
                    draggableId={t._id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        className="card"
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        {t.title}
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>

        </div>
      </DragDropContext>
      {selectedTask && (
  <TaskModal
    task={selectedTask}
    closeModal={() => setSelectedTask(null)}
  />
)}
    </div>
  );
}

export default ProjectBoard;