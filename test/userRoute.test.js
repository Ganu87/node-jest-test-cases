const request = require("supertest");
const app = require("../src/index");

describe("User Routes", () => {
  test("GET /users should return all users", async () => {
    const res = await request(app).get("/users");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 1, name: "John Doe" })
      ])
    );
  });

  test("GET /users/:id should return a user", async () => {
    const res = await request(app).get("/users/1");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("name", "John Doe");
  });

  test("POST /users should create a new user", async () => {
    const res = await request(app).post("/users").send({ name: "Alice" });
    expect(res.statusCode).toBe(201);
    expect(res.body).toMatchObject({ name: "Alice" });
  });
});
