/**
 * Reusable form for creating or editing an expense category.
 * Uses `initialValue` when rendered in edit mode.
 */
import { useEffect, useState } from "react";
import type { ExpenseCategory } from "../api";

type Props = {
  initialValue?: ExpenseCategory | null;
  onSubmit: (payload: { name: string; is_active: boolean }) => Promise<void>;
  submitLabel: string;
};

export default function CategoryForm({
  initialValue,
  onSubmit,
  submitLabel,
}: Props) {
  const [name, setName] = useState(initialValue?.name ?? "");
  const [isActive, setIsActive] = useState(initialValue?.is_active ?? true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setName(initialValue?.name ?? "");
    setIsActive(initialValue?.is_active ?? true);
    setError("");
  }, [initialValue]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Keep client side validation minimal and let the backend remain the source of truth.
    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }

    try {
      setIsSaving(true);
      await onSubmit({ name: name.trim(), is_active: isActive });

      if (!initialValue) {
        setName("");
        setIsActive(true);
      }
    } catch {
      setError("Unable to save category.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Travel"
        />
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
        />
        Active
      </label>

      {error ? <p className="error-text">{error}</p> : null}

      <button type="submit" disabled={isSaving}>
        {isSaving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
