import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ErrorBoundary } from "@/components/ErrorBoundary/ErrorBoundary";
import { renderWithProviders } from "@/test/renderWithProviders";

const Bomb = ({ shouldThrow }: { shouldThrow: boolean }) => {
  if (shouldThrow) throw new Error("boom");
  return <div>content</div>;
};

it("renders children when there is no error", () => {
  renderWithProviders(
    <ErrorBoundary section="test section">
      <Bomb shouldThrow={false} />
    </ErrorBoundary>,
  );

  expect(screen.getByText("content")).toBeInTheDocument();
});

it("renders a fallback naming the section when a child throws", () => {
  vi.spyOn(console, "error").mockImplementation(() => {});

  renderWithProviders(
    <ErrorBoundary section="test section">
      <Bomb shouldThrow={true} />
    </ErrorBoundary>,
  );

  expect(
    screen.getByText("The test section failed to load."),
  ).toBeInTheDocument();
});

it("clears the error and re-renders children on retry", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  let shouldThrow = true;

  const Toggling = () => <Bomb shouldThrow={shouldThrow} />;

  const { rerender } = renderWithProviders(
    <ErrorBoundary section="test section">
      <Toggling />
    </ErrorBoundary>,
  );

  expect(
    screen.getByText("The test section failed to load."),
  ).toBeInTheDocument();

  shouldThrow = false;
  const user = userEvent.setup();
  await user.click(screen.getByRole("button", { name: "Try again" }));
  rerender(
    <ErrorBoundary section="test section">
      <Toggling />
    </ErrorBoundary>,
  );

  expect(screen.getByText("content")).toBeInTheDocument();
});
