const activityLog = require("./activity-log");
 const express = require("express");
const cors = require("cors");

const {
  getCompanyDashboard,
  createTask,
  getTasks,
  completeTask
} = require("./company-manager");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    company: "Macha AI",
    status: "online",
    employees: 15
  });
});

app.get("/dashboard", (req, res) => {
  res.json(getCompanyDashboard());
});

app.get("/tasks", (req, res) => {
  res.json(getTasks());
});

app.post("/tasks", (req, res) => {
  const { title, assignedTo } = req.body;

  if (!title) {
    return res.status(400).json({ error: "Task title required" });
  }

  res.json(createTask(title, assignedTo));
});

app.post("/tasks/:id/complete", (req, res) => {
  const task = completeTask(req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
});

if (require.main === module) {
  app.listen(process.env.PORT || 3000);
}

module.exports = app;
app.get("/api/activity", (req, res) => {
  res.json(activityLog.getActivities());
});
app.post("/api/activity", (req, res) => {
  const { type, description, status } = req.body;

  const activity = activityLog.addActivity(
    type,
    description,
    status || "completed"
  );

  res.json({
    success: true,
    activity
  });
});
const activityLog = require("./activity-log");
