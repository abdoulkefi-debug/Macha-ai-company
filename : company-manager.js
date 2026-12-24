
const { getEmployees } = require("./ai-workers");
const {
  createTask,
  getTasks,
  completeTask
} = require("./task-manager");

function getCompanyDashboard() {
  return {
    company: "Macha AI",
    manager: {
      name: "General Manager",
      status: "active"
    },
    employees: getEmployees(),
    totalEmployees: getEmployees().length,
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
