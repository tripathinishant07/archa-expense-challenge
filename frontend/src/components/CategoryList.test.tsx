import { render, screen } from "@testing-library/react";
import CategoryList from "./CategoryList";

describe("CategoryList", () => {
  // Verify that active/inactive state is rendered correctly from props.
  it("shows active and inactive states correctly", () => {
    render(
      <CategoryList
        categories={[
          { id: 1, name: "Travel", is_active: true },
          { id: 2, name: "Office", is_active: false },
        ]}
        selectedCategoryId={1}
        onSelect={() => {}}
        onEdit={() => {}}
      />,
    );

    expect(screen.getByText("Travel")).toBeInTheDocument();
    expect(screen.getByText("Office")).toBeInTheDocument();
    expect(screen.getAllByText("Active")).toHaveLength(1);
    expect(screen.getAllByText("Inactive")).toHaveLength(1);
  });
});
