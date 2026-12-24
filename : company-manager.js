
const { getEmployees } = require("./ai-workers");
const {
  createTask,
  getTasks,
  completeTask
} = require("./task-manager");

function getCompanyDashboard() {
  return {
    company: "Macha AI",
    manager: "General Manager",
    employees: getEmployees(),
    tasks: getTasks(),
    status: "operational"
  };
}

module.exports = {
  getCompanyDashboard,
  createTask,
  getTasks,
  completeTask
};
