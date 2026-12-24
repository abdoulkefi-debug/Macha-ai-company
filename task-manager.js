
const tasks = [];

function createTask(title, assignedTo = "General Manager") {
  const task = {
    id: tasks.length + 1,
    title,
    assignedTo,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  return task;
}

function getTasks() {
  return tasks;
}

function completeTask(id) {
  const task = tasks.find(t => t.id === Number(id));

  if (!task) return null;

  task.status = "completed";
  return task;
}

module.exports = {
  createTask,
  getTasks,
  completeTask
};
