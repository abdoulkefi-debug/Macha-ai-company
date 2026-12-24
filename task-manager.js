const { getEmployees } = require("./ai-workers");
const { saveMemory, readMemory } = require("./memory");

let tasks = readMemory().tasks || [];

function createTask(title, assignedTo) {
  const employees = getEmployees();

  const employee = assignedTo
    ? employees.find(e => e.id === Number(assignedTo))
    : employees.find(e => e.assignedTasks.length === 0);

  if (!employee) {
    throw new Error("Employee not found");
  }

  const task = {
    id: Date.now(),
    title,
    assignedTo: employee.name,
    employeeId: employee.id,
    department: employee.department,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  employee.assignedTasks.push(task.id);
  saveMemory({ tasks });

  return task;
}

function getTasks() {
  return tasks;
}

function completeTask(id) {
  const task = tasks.find(t => t.id === Number(id));
  if (!task) return null;

  task.status = "completed";
  saveMemory({ tasks });

  return task;
}

module.exports = { createTask, getTasks, completeTask };
