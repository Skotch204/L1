import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders security incidents heading", () => {
  render(<App />);
  expect(
    screen.getByText(/Безопасность в жилых комплексах/i)
  ).toBeInTheDocument();
});
