/**
 * Displays categories and exposes select/edit actions.
 */
import type { ExpenseCategory } from "../api";

type Props = {
  categories: ExpenseCategory[];
  selectedCategoryId: number | null;
  onSelect: (category: ExpenseCategory) => void;
  onEdit: (category: ExpenseCategory) => void;
};

export default function CategoryList({
  categories,
  selectedCategoryId,
  onSelect,
  onEdit,
}: Props) {
  return (
    <div>
      <h2>Expense Categories</h2>
      <div className="list">
        {categories.map((category) => (
          <div
            key={category.id}
            // Highlight the card being edited so the related form below is easier to associate.
            className={`card ${selectedCategoryId === category.id ? "selected" : ""}`}
          >
            <button
              className="row-button"
              onClick={() => onSelect(category)}
              type="button"
            >
              <div>
                <div className="title">{category.name}</div>
                <div
                  className={`badge ${category.is_active ? "active" : "inactive"}`}
                >
                  {category.is_active ? "Active" : "Inactive"}
                </div>
              </div>
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => onEdit(category)}
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
