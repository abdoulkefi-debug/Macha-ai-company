
export const tasks = [];

export function createTask(title, agentId, priority = "normal") {
  const task = {
    id: Date.now(),
    title,
    agentId,
    priority,
    status: "pending",
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  return task;
}

export function completeTask(taskId) {
  const task = tasks.find(t => t.id === taskId);
  if (!task) return false;

  task.status = "completed";
  task.completedAt = new Date().toISOString();
  return true;
}

export function getTasks() {
  return tasks;
}
