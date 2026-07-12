import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CategoryRail } from "@/components/CategoryRail/CategoryRail";
import { CATEGORIES } from "@/data/generator";
import { renderWithProviders } from "@/test/renderWithProviders";

it("renders an 'All' chip plus one chip per category", () => {
  renderWithProviders(
    <CategoryRail selectedCategory={null} onSelectCategory={() => {}} />,
  );

  expect(screen.getByText("All")).toBeInTheDocument();
  CATEGORIES.forEach((category) => {
    expect(screen.getByText(category)).toBeInTheDocument();
  });
});

it("calls onSelectCategory with the clicked category", async () => {
  const onSelectCategory = vi.fn();
  renderWithProviders(
    <CategoryRail
      selectedCategory={null}
      onSelectCategory={onSelectCategory}
    />,
  );

  const user = userEvent.setup();
  await user.click(screen.getByText(CATEGORIES[0]!));

  expect(onSelectCategory).toHaveBeenCalledWith(CATEGORIES[0]);
});

it("calls onSelectCategory with null when 'All' is clicked", async () => {
  const onSelectCategory = vi.fn();
  renderWithProviders(
    <CategoryRail
      selectedCategory={CATEGORIES[0]!}
      onSelectCategory={onSelectCategory}
    />,
  );

  const user = userEvent.setup();
  await user.click(screen.getByText("All"));

  expect(onSelectCategory).toHaveBeenCalledWith(null);
});
