import { User } from "../models/user";

// In-memory repository for example. Replace with DB implementation.
let store: User[] = [];

export function findAll(): User[] {
  return [...store];
}

export async function save(user: User): Promise<void> {
  store.push(user);
}

export function clear(): void {
  store = [];
}
