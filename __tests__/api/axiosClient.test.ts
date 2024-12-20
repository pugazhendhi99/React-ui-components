import axiosClient from "../../src/api/axiosClient";
import { getLocalStorage } from "../../src/utils/localStorage";
import MockAdapter from "axios-mock-adapter";

// Mock localStorage utility
jest.mock("../../src/utils/localStorage", () => ({
  getLocalStorage: jest.fn(),
}));

describe("axiosClient", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(axiosClient); // Apply mock adapter to axiosClient
    jest.spyOn(console, "error").mockImplementation(() => {}); // Suppress console.error
  });

  afterEach(() => {
    mock.restore(); // Reset mock adapter
    jest.restoreAllMocks();
  });

  test("should include Authorization header when token is present", async () => {
    (getLocalStorage as jest.Mock).mockReturnValue("mock-token");

    mock.onGet("/data").reply(200, {});

    await axiosClient.get("/data");

    expect(mock.history.get[0].headers.Authorization).toBe("Bearer mock-token");
  });

  test("should retry failed requests with a 500 status code", async () => {
    mock.onGet("/data").reply(500); // Always return 500

    await expect(axiosClient.get("/data")).rejects.toThrow(); // Expect a rejection
    expect(mock.history.get.length).toBe(4); // 1 initial request + 3 retries
  });

  test("should not retry failed requests with a 400 status code", async () => {
    mock.onGet("/data").reply(400); // Return a client error

    await expect(axiosClient.get("/data")).rejects.toThrow(); // Expect a rejection
    expect(mock.history.get.length).toBe(1); // Only one request (no retries)
  });

  test("should handle global errors in response interceptor", async () => {
    mock.onGet("/data").reply(401, { message: "Unauthorized" });

    await expect(axiosClient.get("/data")).rejects.toThrow(
      "Request failed with status code 401",
    );
    expect(console.error).toHaveBeenCalledWith("API error:", {
      message: "Unauthorized",
    });
  });
});
