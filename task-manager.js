
const { saveMemory, readMemory } = require("./memory");

let tasks = readMemory().tasks || [];

function createTask(title, assignedTo = "General Manager") {
  const task = {
    id: Date.now(),
    title,
    assignedTo,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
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
