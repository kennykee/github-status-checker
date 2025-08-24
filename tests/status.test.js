// tests/statusController.test.js
import { getStatuses } from "../controllers/statusController.js";
import { Status } from "../models/index.js";

jest.mock("../models/index.js", () => ({
  Status: {
    findAll: jest.fn(),
  },
}));

describe("statusController.getStatuses", () => {
  let req, res, next;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    next = jest.fn();
  });

  it("should return statuses with 200", async () => {
    const fakeData = [{ id: 1, description: "OK" }];
    Status.findAll.mockResolvedValue(fakeData);

    await getStatuses(req, res, next);

    expect(Status.findAll).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(fakeData);
  });

  it("should call next(err) if db fails", async () => {
    const error = new Error("DB error");
    Status.findAll.mockRejectedValue(error);

    await getStatuses(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
  });
});
