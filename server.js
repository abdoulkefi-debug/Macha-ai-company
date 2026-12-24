
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    company: "Macha AI",
    status: "online",
    manager: "General Manager",
    employees: 15,
    message: "Macha AI Company is running"
  });
});

app.get("/status", (req, res) => {
  res.json({
    status: "active",
    company: "Macha AI",
    ai_employees: 15
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Macha AI running on port ${PORT}`);
});
