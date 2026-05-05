import { useState } from 'react';
import type { Category, ListingFormData } from '@/types';
import Button from '@/components/ui/Button';
import styles from './ListingForm.module.css';

type ListingFormProps = {
  categories: Category[];
  initialData?: ListingFormData;
  onSubmit: (data: ListingFormData) => void;
  isSubmitting?: boolean;
  submitLabel?: string;
};

export default function ListingForm({
  categories,
  initialData,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Submit',
}: ListingFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [description, setDescription] = useState(initialData?.description || '');
  const [categoryId, setCategoryId] = useState(initialData?.category_id || '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Title is required';
    else if (title.trim().length < 3) errs.title = 'Title must be at least 3 characters';
    if (!description.trim()) errs.description = 'Description is required';
    else if (description.trim().length < 10) errs.description = 'Description must be at least 10 characters';
    if (!categoryId) errs.categoryId = 'Please select a category';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ title: title.trim(), description: description.trim(), category_id: categoryId });
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      <div className={styles.field}>
        <label htmlFor="listing-title" className={styles.label}>Title</label>
        <input
          id="listing-title"
          type="text"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
          placeholder="Enter listing title"
          className={`${styles.input} ${errors.title ? styles.inputError : ''}`}
        />
        {errors.title && <p className={styles.errorMsg}>{errors.title}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="listing-category" className={styles.label}>Category</label>
        <select
          id="listing-category"
          value={categoryId}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setCategoryId(e.target.value)}
          className={`${styles.select} ${errors.categoryId ? styles.inputError : ''}`}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
        {errors.categoryId && <p className={styles.errorMsg}>{errors.categoryId}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="listing-description" className={styles.label}>Description</label>
        <textarea
          id="listing-description"
          value={description}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)}
          placeholder="Describe your product in detail..."
          rows={6}
          className={`${styles.textarea} ${errors.description ? styles.inputError : ''}`}
        />
        {errors.description && <p className={styles.errorMsg}>{errors.description}</p>}
        <p className={styles.charCount}>{description.length} characters</p>
      </div>

      <div className={styles.actions}>
        <Button type="submit" disabled={isSubmitting} size="lg">
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}
