
import { screen, render } from "@testing-library/react";
import Login from "./Login";

test("renders email input", () => {
  render(<Login />);

  const emailElement = screen.getByLabelText("Email");
  expect(emailElement).toBeInTheDocument()
});