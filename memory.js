
const memory = [];

export function saveMemory(type, content) {
  const entry = {
    id: Date.now(),
    type,
    content,
    createdAt: new Date().toISOString()
  };

  memory.push(entry);
  return entry;
}

export function getMemory() {
  return memory;
}

export function clearMemory() {
  memory.length = 0;
}

export default memory;
