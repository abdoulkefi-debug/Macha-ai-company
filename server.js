
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("."));

const employees = [
"AI Manager",
"Marketing",
"Sales",
"Research",
"Finance",
"Customer Support",
"Strategy",
"Content Creator",
"Social Media",
"Market Analyst",
"Business Development",
"Operations",
"Data Analyst",
"Product Manager",
"Automation"
];

let activities = [];

app.get("/api/status", (req, res) => {
  res.json({
    company: "Macha AI",
    status: "online",
    capital: 0,
    employees: employees.length,
    manager: "AI Manager",
    profitTarget: 500
  });
});

app.get("/api/employees", (req, res) => {
  res.json(employees);
});

app.get("/api/activity", (req, res) => {
  res.json(activities);
});

app.post("/api/command", (req, res) => {
  const command = req.body.command;

  if (!command || !command.trim()) {
    return res.status(400).json({
      error: "Command is required"
    });
  }

  const activity = {
    command,
    date: new Date().toISOString(),
    status: "received"
  };

  activities.unshift(activity);

  res.json({
    success: true,
    message: "Command received by Macha AI",
    activity
  });
});

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Macha AI server running on port " + PORT);
});
