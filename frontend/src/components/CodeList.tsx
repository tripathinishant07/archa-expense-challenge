/**
 * Displays codes for the currently selected category.
 */
import type { ExpenseCode } from "../api";

type Props = {
  codes: ExpenseCode[];
  editingCode: ExpenseCode | null;
  onEdit: (code: ExpenseCode) => void;
};

export default function CodeList({ codes, editingCode, onEdit }: Props) {
  if (!codes.length) {
    return (
      <p className="muted">
        No codes found for this category. Add one using the form above.
      </p>
    );
  }

  return (
    <div className="list">
      {codes.map((code) => (
        <div
          key={code.id}
          // Highlight the card being edited so the related form below is easier to associate.
          className={`card ${editingCode?.id === code.id ? "selected" : ""}`}
        >
          <div>
            <div className="title">{code.code}</div>
            <div className="description">
              {code.description || "No description"}
            </div>
            <div className={`badge ${code.is_active ? "active" : "inactive"}`}>
              {code.is_active ? "Active" : "Inactive"}
            </div>
          </div>

          <button
            type="button"
            className="secondary-button"
            onClick={() => onEdit(code)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}
