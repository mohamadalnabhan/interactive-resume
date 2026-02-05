import { db } from "./db";
import {
  resumeMessages,
  type CreateResumeMessageRequest,
  type ResumeMessageResponse,
} from "@shared/schema";

export interface IStorage {
  createResumeMessage(
    input: CreateResumeMessageRequest,
  ): Promise<ResumeMessageResponse>;
}

export class DatabaseStorage implements IStorage {
  async createResumeMessage(
    input: CreateResumeMessageRequest,
  ): Promise<ResumeMessageResponse> {
    const [created] = await db.insert(resumeMessages).values(input).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
