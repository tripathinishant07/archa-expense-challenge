/**
 * Main page for managing expense categories and codes.
 * Holds top level state for selection, loading, and edit flows.
 */
import { useEffect, useState, useRef } from "react";
import {
  createCategory,
  createCode,
  getCategories,
  getCodes,
  updateCategory,
  updateCode,
  type ExpenseCategory,
  type ExpenseCode,
} from "./api";
import CategoryForm from "./components/CategoryForm";
import CategoryList from "./components/CategoryList";
import CodeForm from "./components/CodeForm";
import CodeList from "./components/CodeList";
import "./index.css";

export default function App() {
  // Top level data state loaded from the backend.
  const [categories, setCategories] = useState<ExpenseCategory[]>([]);
  const [selectedCategory, setSelectedCategory] =
    useState<ExpenseCategory | null>(null);
  const [codes, setCodes] = useState<ExpenseCode[]>([]);

  // UI state for loading/error feedback and edit sections.
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingCodes, setLoadingCodes] = useState(false);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Edit targets shown in the lower edit forms.
  const [editingCategory, setEditingCategory] =
    useState<ExpenseCategory | null>(null);
  const [editingCode, setEditingCode] = useState<ExpenseCode | null>(null);

  const editCodeRef = useRef<HTMLDivElement | null>(null);
  const editCategoryRef = useRef<HTMLDivElement | null>(null);

  // Fetch all categories and keep the current selection in sync after writes.
  async function loadCategories() {
    try {
      setLoadingCategories(true);
      setPageError("");
      const data = await getCategories();
      setCategories(data);

      if (!selectedCategory && data.length > 0) {
        setSelectedCategory(data[0]);
      } else if (selectedCategory) {
        const updatedSelected =
          data.find((item) => item.id === selectedCategory.id) || null;
        setSelectedCategory(updatedSelected);
      }
    } catch {
      setPageError("Failed to load categories.");
    } finally {
      setLoadingCategories(false);
    }
  }

  // Fetch codes only for the selected category.
  async function loadCodes(categoryId: number) {
    try {
      setLoadingCodes(true);
      setPageError("");
      const data = await getCodes(categoryId);
      setCodes(data);
    } catch {
      setPageError("Failed to load expense codes.");
    } finally {
      setLoadingCodes(false);
    }
  }

  useEffect(() => {
    void loadCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      void loadCodes(selectedCategory.id);
    } else {
      setCodes([]);
    }
  }, [selectedCategory]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  // Category writes use pessimistic updates: refresh from the backend after save.
  async function handleCreateCategory(payload: {
    name: string;
    is_active: boolean;
  }) {
    await createCategory(payload);
    setSuccessMessage("Category added successfully.");
    await loadCategories();
  }

  // Category edits use full PUT payloads, so the existing category value is preserved.
  async function handleUpdateCategory(payload: {
    name: string;
    is_active: boolean;
  }) {
    if (!editingCategory) return;
    await updateCategory(editingCategory.id, payload);
    setEditingCategory(null);
    await loadCategories();
  }

  // Code writes use pessimistic updates: refresh from the backend after save.
  async function handleCreateCode(payload: {
    code: string;
    description: string;
    is_active: boolean;
  }) {
    if (!selectedCategory || !payload.code) return;
    await createCode(selectedCategory.id, {
      code: payload.code,
      description: payload.description,
      is_active: payload.is_active,
    });
    setSuccessMessage("Code added successfully.");
    await loadCodes(selectedCategory.id);
  }

  // Code edits use full PUT payloads, so the existing code value is preserved.
  async function handleUpdateCode(payload: {
    code: string;
    description: string;
    is_active: boolean;
  }) {
    if (!editingCode || !selectedCategory) return;
    await updateCode(editingCode.id, {
      code: payload.code,
      description: payload.description,
      is_active: payload.is_active,
    });
    setEditingCode(null);
    await loadCodes(selectedCategory.id);
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Expense Admin Tool</h1>
        <p className="muted">
          Internal tool for managing expense categories and codes.
        </p>
      </header>

      {pageError ? <div className="banner-error">{pageError}</div> : null}
      {successMessage && <div className="banner-success">{successMessage}</div>}
      <div className="layout">
        <section className="panel">
          <CategoryForm
            submitLabel="Add Category"
            onSubmit={handleCreateCategory}
          />

          <hr />

          {loadingCategories ? (
            <p className="muted">Loading categories...</p>
          ) : (
            <CategoryList
              categories={categories}
              selectedCategoryId={selectedCategory?.id ?? null}
              onSelect={(category) => {
                setSelectedCategory(category);
                setEditingCode(null);
              }}
              onEdit={(category) => {
                setEditingCategory(category);
                setTimeout(() => {
                  editCategoryRef.current?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }, 0);
              }}
            />
          )}

          {editingCategory ? (
            <div ref={editCategoryRef}>
              <hr />
              <h3>Edit Category - {editingCategory.name}</h3>
              <CategoryForm
                initialValue={editingCategory}
                submitLabel="Save Category"
                onSubmit={handleUpdateCategory}
              />
              <div className="form-actions">
                <button
                  type="button"
                  className="secondary-button full-width"
                  onClick={() => setEditingCategory(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : null}
        </section>

        <section className="panel">
          {!selectedCategory ? (
            <p className="muted">
              Select a category to view and add expense codes.
            </p>
          ) : (
            <>
              <h2>Add Code - {selectedCategory.name}</h2>

              <CodeForm
                isCreate
                submitLabel="Add Code"
                onSubmit={handleCreateCode}
              />

              <hr />

              <h3>{selectedCategory.name} Codes</h3>

              {loadingCodes ? (
                <p className="muted">Loading codes...</p>
              ) : (
                <CodeList
                  codes={codes}
                  editingCode={editingCode}
                  onEdit={(code) => {
                    setEditingCode(code);
                    setTimeout(() => {
                      editCodeRef.current?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }, 0);
                  }}
                />
              )}

              {editingCode ? (
                <div ref={editCodeRef}>
                  <hr />
                  <h3>Edit Code - {editingCode.code}</h3>
                  <CodeForm
                    initialValue={editingCode}
                    submitLabel="Save Code"
                    onSubmit={handleUpdateCode}
                  />
                  <div className="form-actions">
                    <button
                      type="button"
                      className="secondary-button full-width"
                      onClick={() => setEditingCode(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </div>
  );
}
