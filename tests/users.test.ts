import request from "supertest";
import app from "../src/app";
import * as repo from "../src/repositories/userRepository";

beforeEach(() => {
  repo.clear();
});

describe("Users API", () => {
  test("GET /health", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("status", "ok");
  });

  test("GET /users initially empty", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });

  test("POST /users creates user", async () => {
    const payload = { name: "Alice", email: "alice@example.com" };
    const res = await request(app).post("/users").send(payload);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe(payload.name);
  });

  test("POST /users validation fails", async () => {
    const res = await request(app).post("/users").send({ name: "NoEmail" });
    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty("error");
  });
});
