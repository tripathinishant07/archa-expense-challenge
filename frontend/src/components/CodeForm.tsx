/**
 * Reusable form for creating or editing an expense code.
 * In edit mode, the existing code value is resubmitted to support full PUT updates.
 */
import { useEffect, useState } from "react";
import type { ExpenseCode } from "../api";

type Props = {
  initialValue?: ExpenseCode | null;
  isCreate?: boolean;
  onSubmit: (payload: {
    code: string;
    description: string;
    is_active: boolean;
  }) => Promise<void>;
  submitLabel: string;
};

export default function CodeForm({
  initialValue,
  isCreate = false,
  onSubmit,
  submitLabel,
}: Props) {
  const [code, setCode] = useState(initialValue?.code ?? "");
  const [description, setDescription] = useState(
    initialValue?.description ?? "",
  );
  const [isActive, setIsActive] = useState(initialValue?.is_active ?? true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setCode(initialValue?.code ?? "");
    setDescription(initialValue?.description ?? "");
    setIsActive(initialValue?.is_active ?? true);
    setError("");
  }, [initialValue]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (isCreate && !code.trim()) {
      setError("Code is required.");
      return;
    }

    try {
      setIsSaving(true);

      // For edit mode, resubmit the existing code value because the backend expects
      // a full PUT payload rather than a partial update.
      await onSubmit({
        code: isCreate ? code.trim() : (initialValue?.code ?? ""),
        description: description.trim(),
        is_active: isActive,
      });

      if (isCreate) {
        setCode("");
        setDescription("");
        setIsActive(true);
      }
    } catch {
      setError("Unable to save code.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {isCreate ? (
        <label>
          Code
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. FLIGHT"
          />
        </label>
      ) : null}

      <label>
        Description
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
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
