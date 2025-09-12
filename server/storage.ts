import { type User, type InsertUser, type Slogan, type InsertSlogan } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  saveSlogan(slogan: InsertSlogan): Promise<Slogan>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private slogans: Map<string, Slogan>;

  constructor() {
    this.users = new Map();
    this.slogans = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async saveSlogan(insertSlogan: InsertSlogan): Promise<Slogan> {
    const id = randomUUID();
    const slogan: Slogan = { 
      ...insertSlogan, 
      id,
      language: insertSlogan.language || "en",
      variants: insertSlogan.variants || 5,
      explainMeaning: insertSlogan.explainMeaning || "false",
      tone: insertSlogan.tone || "formal"
    };
    this.slogans.set(id, slogan);
    return slogan;
  }
}

export const storage = new MemStorage();
