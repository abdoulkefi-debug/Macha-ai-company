
import agents from "./agents.js";
import { tasks, createTask, completeTask } from "./tasks.js";

export const manager = {
  name: "Osama",
  company: "Macha AI",

  getAgents() {
    return agents;
  },

  assignTask(title, agentId, priority = "normal") {
    const agent = agents.find(a => a.id === agentId);
    if (!agent) throw new Error("Agent not found");

    return createTask(title, agentId, priority);
  },

  finishTask(taskId) {
    return completeTask(taskId);
  },

  getDashboard() {
    return {
      totalAgents: agents.length,
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === "completed").length,
      pendingTasks: tasks.filter(t => t.status === "pending").length
    };
  }
};

export default manager;
