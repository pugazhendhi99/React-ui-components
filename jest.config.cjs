const nextJest = require("next/jest");

const createJestConfig = nextJest({
  dir: "./", // Path to your Next.js app
});

const customJestConfig = {
  // Setup test environment
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testEnvironment: "jest-environment-jsdom",

  // Path aliases (optional, matches tsconfig.json)
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },

  // Enable coverage collection
  collectCoverage: true,
  coverageDirectory: "coverage", // Directory where coverage reports will be generated
  coverageReporters: ["json", "lcov", "text", "clover"], // Formats for coverage output

  // Exclude certain paths from being tested
  testPathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/src/app/", // Adding src/app directory to the ignore patterns
  ],
};

module.exports = createJestConfig(customJestConfig);
