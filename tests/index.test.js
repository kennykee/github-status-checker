import request from "supertest";
import app from "../index.js";
import Status from "../models/Status.js";
import path from "path";
import fs from "fs";
import { jest } from "@jest/globals";

jest.mock("../models/Status.js");

describe("Github Status Checker App", () => {
  describe("GET /", () => {
    it("should return the index.html page", async () => {
      const res = await request(app).get("/");
      expect(res.statusCode).toBe(200);
      expect(res.headers["content-type"]).toMatch(/html/);
      expect(res.text).toMatch(/Github Status Checker|<html/i);
    });
  });

  describe("GET /record", () => {
    it("should return the latest status with all fields", async () => {
      const mockStatus = {
        id: 1,
        description: "All good",
        indicator: "none",
        componentStatuses: JSON.stringify([{ name: "API", status: "operational" }]),
        incidents: JSON.stringify([]),
        maintenances: JSON.stringify([]),
        createdAt: new Date().toISOString(),
      };
      Status.findOne = jest.fn().mockResolvedValue(mockStatus);
      const res = await request(app).get("/record");
      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual(
        expect.objectContaining({
          description: "All good",
          indicator: "none",
          componentStatuses: mockStatus.componentStatuses,
          incidents: mockStatus.incidents,
          maintenances: mockStatus.maintenances,
        })
      );
    });

    it("should return 500 if Status.findOne throws", async () => {
      Status.findOne = jest.fn().mockRejectedValue(new Error("DB error"));
      const res = await request(app).get("/record");
      expect(res.statusCode).toBe(500);
      expect(res.body).toEqual({ message: "Internal server error" });
    });
  });

  describe("Static file serving", () => {
    it("should serve public/common.js", async () => {
      const res = await request(app).get("/common.js");
      expect(res.statusCode).toBe(200);
      expect(res.headers["content-type"]).toMatch(/javascript/);
      expect(res.text.length).toBeGreaterThan(0);
    });
  });
});
