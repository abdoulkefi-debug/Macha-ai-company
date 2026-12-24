import agents from "./agents.js";
import { tasks, createTask, completeTask } from "./tasks.js";
import { saveMemory, getMemory } from "./memory.js";

export const manager = {
  name: "Osama",
  company: "Macha AI",

  getAgents() {
    return agents;
  },

  assignTask(title, agentId, priority = "normal") {
    const agent = agents.find(a => a.id === agentId);
    if (!agent) throw new Error("Agent not found");

    const task = createTask(title, agentId, priority);
    saveMemory("task", `تم إسناد المهمة ${title} إلى ${agent.name}`);
    return task;
  },

  finishTask(taskId) {
    const result = completeTask(taskId);
    if (result) saveMemory("completed", `تم إنهاء المهمة رقم ${taskId}`);
    return result;
  },

  getDashboard() {
    return {
      totalAgents: agents.length,
      totalTasks: tasks.length,
      completedTasks: tasks.filter(t => t.status === "completed").length,
      pendingTasks: tasks.filter(t => t.status === "pending").length,
      memories: getMemory().length
    };
  }
};

export default manager;
