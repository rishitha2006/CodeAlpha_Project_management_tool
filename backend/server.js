const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const http = require("http");
const { Server } = require("socket.io");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// HTTP server (IMPORTANT for socket.io)
const server = http.createServer(app);

// Socket setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", (socket) => {

  console.log("User connected:", socket.id);

  // JOIN PROJECT ROOM
  socket.on("joinProject", (projectId) => {
    socket.join(projectId);
  });

  // TASK CREATED
  socket.on("taskCreated", (data) => {
    io.to(data.projectId).emit("taskCreated");
  });

  // TASK UPDATED
  socket.on("taskUpdated", (data) => {
    io.to(data.projectId).emit("taskUpdated");
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });

});

// routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/comments", require("./routes/commentRoutes"));
app.use(
  "/api/notifications",
  require("./routes/notificationRoutes")
);
app.post("/api/projects/create", (req, res) => {
  console.log(req.body);

  res.json({ message: "Project created successfully" });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});