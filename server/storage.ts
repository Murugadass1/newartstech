import { db } from "./db";
import {
  contactMessages,
  type ContactMessageResponse,
  type CreateContactMessageRequest,
  type ContactMessagesListResponse,
} from "@shared/schema";

export interface IStorage {
  createContactMessage(
    input: CreateContactMessageRequest,
  ): Promise<ContactMessageResponse>;
  getContactMessages(): Promise<ContactMessagesListResponse>;
}

export class DatabaseStorage implements IStorage {
  async createContactMessage(
    input: CreateContactMessageRequest,
  ): Promise<ContactMessageResponse> {
    const [created] = await db
      .insert(contactMessages)
      .values(input)
      .returning();
    return created;
  }

  async getContactMessages(): Promise<ContactMessagesListResponse> {
    return await db.select().from(contactMessages);
  }
}

export const storage = new DatabaseStorage();
