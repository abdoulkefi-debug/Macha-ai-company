const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    company: "Macha AI",
    status: "Running",
    message: "Welcome to Macha AI"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    server: "Online"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Macha AI running on port ${PORT}`);
});
});
app.listen(3000, () => {
  console.log("Macha AI server running on port 3000");
});
app.get("/activity", (req, res) => {
  res.json({
    company: "Macha AI",
    activity: "Active",
    employees: 15,
    manager: "AI Manager",
    tasks: "Monitoring"
  });
});
