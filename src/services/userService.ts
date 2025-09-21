import * as repo from "../repositories/userRepository";
import { User, UserCreate } from "../models/user";
import { v4 as uuidv4 } from "uuid";

export async function getAllUsers(): Promise<User[]> {
  return repo.findAll();
}

export async function createUser(payload: UserCreate): Promise<User> {
  if (!payload.name || !payload.email) {
    throw new Error("name and email are required");
  }
  const user: User = { id: uuidv4(), name: payload.name, email: payload.email };
  await repo.save(user);
  return user;
}
