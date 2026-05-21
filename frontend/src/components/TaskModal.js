import { useEffect, useState } from "react";
import API from "../services/api";

function TaskModal({ task, closeModal }) {

  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  // GET COMMENTS
  const fetchComments = async () => {
    try {
      const res = await API.get(`/comments/${task._id}`);
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComments();
  }, []);

  // ADD COMMENT
  const addComment = async () => {
    if (!text) return;

    try {
      await API.post("/comments", {
        text,
        taskId: task._id,
      });

      setText("");
      fetchComments();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="modalOverlay">

      <div className="modalBox">

        <button className="closeBtn" onClick={closeModal}>
          ✖
        </button>

        <h2>{task.title}</h2>

        <p>Status: {task.status}</p>

        <hr />

        <h3>💬 Comments</h3>

        {/* COMMENT INPUT */}
        <input
          placeholder="Write comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button onClick={addComment}>
          Add Comment
        </button>

        {/* COMMENT LIST */}
        <div style={{ marginTop: "20px" }}>
          {comments.map((c) => (
            <div key={c._id} className="commentCard">
              <strong>{c.userId?.name}</strong>

              <p>{c.text}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default TaskModal;