/**
 * In-memory "database" for tasks.
 * In a real-world app this would be replaced by MongoDB/PostgreSQL etc.
 * Kept separate from the controller so the storage layer can be swapped
 * out later without touching business logic (separation of concerns).
 */

let tasks = [
  {
    id: 1,
    title: "Learn REST API fundamentals",
    completed: true,
    priority: "high",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Build backend endpoints",
    completed: false,
    priority: "high",
    createdAt: new Date().toISOString(),
  },
];

let nextId = 3;

module.exports = {
  getAll: () => tasks,
  getById: (id) => tasks.find((t) => t.id === id),
  create: (data) => {
    const newTask = {
      id: nextId++,
      title: data.title,
      completed: false,
      priority: data.priority || "normal",
      createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    return newTask;
  },
  update: (id, data) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;
    Object.assign(task, data);
    return task;
  },
  remove: (id) => {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;
    tasks.splice(index, 1);
    return true;
  },
};
