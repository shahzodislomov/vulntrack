import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app.js";

describe("GET /api/v1/health", () => {
  it("reports the API identity without exposing implementation headers", async () => {
    const response = await request(createApp()).get("/api/v1/health").expect(200);
    expect(response.body).toEqual({ status: "ok", service: "vulntrack-api" });
    expect(response.headers["x-powered-by"]).toBeUndefined();
  });
});
