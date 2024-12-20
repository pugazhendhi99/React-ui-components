import {
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage,
} from "../../src/utils/localStorage";

describe("localStorageUtils", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("should set and get a string value", () => {
    const key = "testKey";
    const value = "testValue";

    setLocalStorage(key, value);
    const result = getLocalStorage<string>(key);

    expect(result).toBe(value);
  });

  test("should set and get a number value", () => {
    const key = "testNumberKey";
    const value = 42;

    setLocalStorage(key, value);
    const result = getLocalStorage<number>(key);

    expect(result).toBe(value);
  });

  test("should set and get a boolean value", () => {
    const key = "testBooleanKey";
    const value = true;

    setLocalStorage(key, value);
    const result = getLocalStorage<boolean>(key);

    expect(result).toBe(value);
  });

  test("should set and get an object", () => {
    const key = "testObjectKey";
    const value = { name: "John", age: 30 };

    setLocalStorage(key, value);
    const result = getLocalStorage<typeof value>(key);

    expect(result).toEqual(value);
  });

  test("should set and get an array", () => {
    const key = "testArrayKey";
    const value = [1, 2, 3];

    setLocalStorage(key, value);
    const result = getLocalStorage<number[]>(key);

    expect(result).toEqual(value);
  });

  test("should return null for a non-existent key", () => {
    const key = "nonExistentKey";

    const result = getLocalStorage(key);

    expect(result).toBeNull();
  });

  test("should remove a key from localStorage", () => {
    const key = "testKey";
    const value = "testValue";

    setLocalStorage(key, value);
    removeLocalStorage(key);
    const result = getLocalStorage(key);

    expect(result).toBeNull();
  });

  test("should handle invalid JSON gracefully", () => {
    const key = "invalidJSONKey";

    // Mock console.error
    const consoleErrorMock = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    // Insert invalid JSON into localStorage
    localStorage.setItem(key, "{ invalid json }");
    const result = getLocalStorage(key);

    // Verify that the function handles it gracefully
    expect(result).toBeNull();
    expect(consoleErrorMock).toHaveBeenCalledWith(
      `Error parsing localStorage key "${key}":`,
      expect.any(SyntaxError), // Ensures the error logged is a SyntaxError
    );

    // Restore original console.error
    consoleErrorMock.mockRestore();
  });

  test("should handle error when setting localStorage", () => {
    const key = "testKey";
    const value = "testValue";

    // Create a spy for localStorage.setItem
    const setItemMock = jest
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Quota exceeded");
      });

    const consoleErrorMock = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    setLocalStorage(key, value);

    expect(consoleErrorMock).toHaveBeenCalledWith(
      `Error setting localStorage key "${key}":`,
      expect.any(Error),
    );

    // Restore mocks
    consoleErrorMock.mockRestore();
    setItemMock.mockRestore();
  });

  test("should handle error when removing localStorage", () => {
    const key = "testKey";

    // Create a spy for localStorage.removeItem
    const removeItemMock = jest
      .spyOn(Storage.prototype, "removeItem")
      .mockImplementation(() => {
        throw new Error("Quota exceeded");
      });

    const consoleErrorMock = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});

    removeLocalStorage(key);

    expect(consoleErrorMock).toHaveBeenCalledWith(
      `Error removing localStorage key "${key}":`,
      expect.any(Error),
    );

    // Restore mocks
    consoleErrorMock.mockRestore();
    removeItemMock.mockRestore();
  });
});
