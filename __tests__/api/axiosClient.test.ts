// import axios from "axios";
// import axiosRetry from "axios-retry";
// import MockAdapter from "axios-mock-adapter";
// import axiosClient from "../../src/api/axiosClient";
// import { getLocalStorage } from "../../src/utils/localStorage";

// // Mock the localStorage utility
// jest.mock("../../src/utils/localStorage", () => ({
//   getLocalStorage: jest.fn(),
// }));

// describe("axiosClient", () => {
//   let mock: MockAdapter;

//   beforeEach(() => {
//     // Create a mock adapter for Axios
//     mock = new MockAdapter(axios);
//   });

//   afterEach(() => {
//     // Restore Axios to its original state
//     mock.restore();
//   });

//   test("should have the correct base URL", () => {
//     expect(axiosClient.defaults.baseURL).toBe(
//       process.env.NEXT_PUBLIC_API_BASE_URL ||
//         "https://668025b656c2c76b495b4b2e.mockapi.io"
//     );
//   });

//   test("should include Authorization header when token is present", async () => {
//     (getLocalStorage as jest.Mock).mockReturnValue("mock-token");

//     mock.onGet("/data").reply(200);

//     await axiosClient.get("/data");

//     expect(mock.history.get[0].headers.Authorization).toBe("Bearer mock-token");
//   });

//   test("should not include Authorization header when token is absent", async () => {
//     (getLocalStorage as jest.Mock).mockReturnValue(null);

//     mock.onGet("/data").reply(200);

//     await axiosClient.get("/data");

//     expect(mock.history.get[0].headers.Authorization).toBeUndefined();
//   });

//   test("should retry failed requests with a 500 status code", async () => {
//     const retrySpy = jest.spyOn(
//       axiosRetry,
//       "isNetworkOrIdempotentRequestError"
//     );

//     // Mock a failed request
//     mock.onGet("/data").reply(500);

//     await expect(axiosClient.get("/data")).rejects.toThrow();

//     // Check if the retry logic was triggered
//     expect(retrySpy).toHaveBeenCalled();
//   });

//   test("should not retry failed requests with a 400 status code", async () => {
//     mock.onGet("/data").reply(400);

//     await expect(axiosClient.get("/data")).rejects.toThrow();

//     expect(mock.history.get.length).toBe(1); // Only one request made
//   });

//   test("should handle global errors in response interceptor", async () => {
//     console.error = jest.fn(); // Mock console.error

//     mock.onGet("/data").reply(401, { message: "Unauthorized" });

//     await expect(axiosClient.get("/data")).rejects.toThrow(
//       "Request failed with status code 401"
//     );

//     expect(console.error).toHaveBeenCalledWith("API error:", {
//       message: "Unauthorized",
//     });
//   });
// });
