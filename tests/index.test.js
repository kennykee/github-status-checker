import request from "supertest";
import app from "../index.js";
import Status from "../models/Status.js";

jest.mock("../models/Status.js");

describe("GET /record", () => {
  it("returns latest status", async () => {
    const mockStatus = { id: 1, description: "All good" };
    Status.findOne.mockResolvedValue(mockStatus);

    const res = await request(app).get("/record");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(expect.objectContaining({ description: "All good" }));
  });

  it("returns 500 on error", async () => {
    Status.findOne.mockRejectedValue(new Error("DB failed"));

    const res = await request(app).get("/record");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ message: "Internal server error" });
  });
});
