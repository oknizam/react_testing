import { screen, render, fireEvent } from "@testing-library/react";
import Application from "./Application";

describe("Application", () => {

  test("Increment Counter", () => {
    render(<Application />);
    const buttonElement = screen.getByRole("button", { name: "Increment" });
    fireEvent.click(buttonElement);
    // fireEvent.click(buttonElement); if we are showing count 2 trigger event twice
    expect(screen.getByText("Count: 1")).toBeInTheDocument();
  })
})