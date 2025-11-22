import {
  type User,
  type InsertUser,
  type Project,
  type InsertProject,
  type Task,
  type InsertTask,
  type UpdateTask,
  type ProjectWithStats,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getProject(id: string): Promise<Project | undefined>;
  getProjectsByUserId(userId: string): Promise<Project[]>;
  getProjectsWithStats(userId: string): Promise<ProjectWithStats[]>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<void>;

  getTask(id: string): Promise<Task | undefined>;
  getTasksByProjectId(projectId: string): Promise<Task[]>;
  getTasksByUserId(userId: string): Promise<Task[]>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<UpdateTask>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private tasks: Map<string, Task>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.tasks = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getProjectsByUserId(userId: string): Promise<Project[]> {
    return Array.from(this.projects.values())
      .filter((project) => project.userId === userId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async getProjectsWithStats(userId: string): Promise<ProjectWithStats[]> {
    const projects = await this.getProjectsByUserId(userId);
    return projects.map((project) => {
      const projectTasks = Array.from(this.tasks.values()).filter(
        (task) => task.projectId === project.id
      );
      const totalTasks = projectTasks.length;
      const completedTasks = projectTasks.filter((task) => task.completed).length;
      const progress =
        totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      return {
        ...project,
        totalTasks,
        completedTasks,
        progress,
      };
    });
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(
    id: string,
    updateData: Partial<InsertProject>
  ): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updated = { ...project, ...updateData };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<void> {
    this.projects.delete(id);
    const tasksToDelete = Array.from(this.tasks.values())
      .filter((task) => task.projectId === id)
      .map((task) => task.id);
    tasksToDelete.forEach((taskId) => this.tasks.delete(taskId));
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async getTasksByProjectId(projectId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter((task) => task.projectId === projectId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async getTasksByUserId(userId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter((task) => task.userId === userId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      id,
      createdAt: new Date(),
      completedAt: insertTask.completed ? new Date() : null,
    };
    this.tasks.set(id, task);

    const cachedTasks = Array.from(this.tasks.values()).filter(
      (t) => t.userId === insertTask.userId
    );
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("tasks_cache", JSON.stringify(cachedTasks));
    }

    return task;
  }

  async updateTask(
    id: string,
    updateData: Partial<UpdateTask>
  ): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;

    const updated = {
      ...task,
      ...updateData,
      completedAt:
        updateData.completed !== undefined
          ? updateData.completed
            ? new Date()
            : null
          : task.completedAt,
    };
    this.tasks.set(id, updated);

    const cachedTasks = Array.from(this.tasks.values()).filter(
      (t) => t.userId === task.userId
    );
    if (typeof localStorage !== "undefined") {
      localStorage.setItem("tasks_cache", JSON.stringify(cachedTasks));
    }

    return updated;
  }

  async deleteTask(id: string): Promise<void> {
    const task = this.tasks.get(id);
    this.tasks.delete(id);

    if (task && typeof localStorage !== "undefined") {
      const cachedTasks = Array.from(this.tasks.values()).filter(
        (t) => t.userId === task.userId
      );
      localStorage.setItem("tasks_cache", JSON.stringify(cachedTasks));
    }
  }
}

export const storage = new MemStorage();
