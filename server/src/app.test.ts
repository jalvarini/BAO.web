import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";
import { BookmarkStore } from "./store.js";

let app: ReturnType<typeof createApp>;

beforeEach(() => {
  app = createApp(new BookmarkStore());
});

describe("BAO.web API", () => {
  it("reports health", async () => {
    const res = await request(app).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("starts with an empty list", async () => {
    const res = await request(app).get("/api/bookmarks");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates and lists a bookmark", async () => {
    const create = await request(app)
      .post("/api/bookmarks")
      .send({ title: "Example", url: "https://example.com" });
    expect(create.status).toBe(201);
    expect(create.body.id).toBeTruthy();
    expect(create.body.title).toBe("Example");

    const list = await request(app).get("/api/bookmarks");
    expect(list.body).toHaveLength(1);
    expect(list.body[0].url).toBe("https://example.com");
  });

  it("rejects invalid payloads", async () => {
    const res = await request(app)
      .post("/api/bookmarks")
      .send({ title: "", url: "not-a-url" });
    expect(res.status).toBe(400);
  });

  it("deletes a bookmark", async () => {
    const create = await request(app)
      .post("/api/bookmarks")
      .send({ title: "Temp", url: "https://temp.example" });
    const del = await request(app).delete(`/api/bookmarks/${create.body.id}`);
    expect(del.status).toBe(204);

    const list = await request(app).get("/api/bookmarks");
    expect(list.body).toHaveLength(0);
  });
});
