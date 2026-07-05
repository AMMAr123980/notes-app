import React, { useEffect, useState } from 'react';
import { FiX } from 'react-icons/fi';
import { validateNoteForm } from '../utils/validators';

const DEFAULT_CATEGORIES = ['General', 'Work', 'Personal', 'Ideas', 'Study'];

export default function NoteModal({ isOpen, onClose, onSubmit, initialNote, isSubmitting }) {
  const [form, setForm] = useState({ title: '', description: '', category: 'General' });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm({
        title: initialNote?.title || '',
        description: initialNote?.description || '',
        category: initialNote?.category || 'General',
      });
      setErrors({});
    }
  }, [isOpen, initialNote]);

  if (!isOpen) return null;

  const handleChange = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateNoteForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" onClick={onClose} />

      <div className="animate-scale-in card-surface relative w-full max-w-lg p-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">
            {initialNote ? 'Edit Note' : 'Add New Note'}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close"
          >
            <FiX size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Title</label>
            <input
              type="text"
              value={form.title}
              onChange={handleChange('title')}
              className="input-field"
              placeholder="e.g. Q3 planning notes"
              autoFocus
            />
            {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Category</label>
            <input
              type="text"
              list="category-options"
              value={form.category}
              onChange={handleChange('category')}
              className="input-field"
              placeholder="e.g. Work"
            />
            <datalist id="category-options">
              {DEFAULT_CATEGORIES.map((c) => (
                <option key={c} value={c} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-600 dark:text-slate-300">Description</label>
            <textarea
              value={form.description}
              onChange={handleChange('description')}
              rows={5}
              className="input-field resize-none"
              placeholder="Write your note here…"
            />
            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting} className="btn-primary">
              {isSubmitting ? 'Saving…' : initialNote ? 'Save Changes' : 'Add Note'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
