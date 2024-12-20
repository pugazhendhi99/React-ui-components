import { formatDate } from "../../src/utils/date";

describe("formatDate", () => {
  it("should format a valid date string correctly", () => {
    const date = "2024-12-25"; // Christmas
    const formatted = formatDate(date);
    expect(formatted).toBe("December 25, 2024"); // Adjust based on locale
  });

  it("should handle invalid date strings gracefully", () => {
    const date = "invalid-date";
    expect(() => formatDate(date)).toThrowError("Invalid date string");
  });

  it("should handle an empty string gracefully", () => {
    const date = "";
    expect(() => formatDate(date)).toThrowError("Invalid date string");
  });

  it("should handle date objects as input", () => {
    const dateObj = new Date(2024, 11, 25); // December 25, 2024 (0-based month)
    const formatted = formatDate(dateObj.toISOString());
    expect(formatted).toBe("December 25, 2024"); // Adjust based on locale
  });
});
