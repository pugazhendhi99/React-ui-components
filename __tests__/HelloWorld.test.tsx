import { render, screen } from "@testing-library/react";
import HelloWorld from "../src/components/HelloWorld";

describe("HelloWorld Component", () => {
  it("renders the correct greeting", () => {
    render(<HelloWorld name="Next.js" />);
    expect(screen.getByText("Hello, Next.js!")).toBeInTheDocument();
  });
});
