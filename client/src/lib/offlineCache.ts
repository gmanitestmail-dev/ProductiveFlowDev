import type { Task } from "@shared/schema";

const CACHE_KEY = "tasks_cache";
const CACHE_VERSION_KEY = "tasks_cache_version";

export const offlineCache = {
  saveTasks: (tasks: Task[]) => {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(tasks));
      localStorage.setItem(CACHE_VERSION_KEY, Date.now().toString());
    } catch (error) {
      console.error("Failed to cache tasks:", error);
    }
  },

  getTasks: (): Task[] => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      return cached ? JSON.parse(cached) : [];
    } catch (error) {
      console.error("Failed to retrieve cached tasks:", error);
      return [];
    }
  },

  clearCache: () => {
    try {
      localStorage.removeItem(CACHE_KEY);
      localStorage.removeItem(CACHE_VERSION_KEY);
    } catch (error) {
      console.error("Failed to clear task cache:", error);
    }
  },

  syncTask: (task: Task) => {
    const tasks = offlineCache.getTasks();
    const index = tasks.findIndex((t) => t.id === task.id);
    if (index >= 0) {
      tasks[index] = task;
    } else {
      tasks.push(task);
    }
    offlineCache.saveTasks(tasks);
  },

  deleteTask: (taskId: string) => {
    const tasks = offlineCache.getTasks().filter((t) => t.id !== taskId);
    offlineCache.saveTasks(tasks);
  },

  reconcileWithServer: (serverTasks: Task[]) => {
    try {
      const serverTaskIds = new Set(serverTasks.map(t => t.id));
      const cachedTasks = offlineCache.getTasks();
      
      const validCachedTasks = cachedTasks.filter(t => serverTaskIds.has(t.id));
      
      const mergedTasks = serverTasks.map(serverTask => {
        const cached = validCachedTasks.find(t => t.id === serverTask.id);
        return cached && new Date(cached.createdAt) > new Date(serverTask.createdAt) 
          ? cached 
          : serverTask;
      });
      
      offlineCache.saveTasks(mergedTasks);
      return mergedTasks;
    } catch (error) {
      console.error("Failed to reconcile cache:", error);
      return serverTasks;
    }
  },
};

export function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission === "default") {
    Notification.requestPermission().then((permission) => {
      console.log("Notification permission:", permission);
    });
  }
}

export function showNotification(title: string, options?: NotificationOptions) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, options);
  }
}
