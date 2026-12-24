const { getEmployees } = require("./ai-workers");
const { createTask } = require("./task-manager");

function managerDecision(instruction) {
  if (!instruction || typeof instruction !== "string") {
    throw new Error("Instruction required");
  }

  const employees = getEmployees();

  const selected = employees.find(employee =>
    instruction.toLowerCase().includes(
      employee.department.toLowerCase()
    )
  );

  const employee = selected || employees[0];

  return createTask(instruction, employee.id);
}

module.exports = { managerDecision };
