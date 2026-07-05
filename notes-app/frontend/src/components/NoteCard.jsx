import React from 'react';
import { FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';

const CATEGORY_COLORS = [
  'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300',
  'bg-accent-50 text-accent-700 dark:bg-accent-900/30 dark:text-accent-300',
  'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300',
  'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300',
];

function colorForCategory(category = '') {
  let hash = 0;
  for (let i = 0; i < category.length; i++) hash = category.charCodeAt(i) + ((hash << 5) - hash);
  return CATEGORY_COLORS[Math.abs(hash) % CATEGORY_COLORS.length];
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="card-surface group flex h-full flex-col gap-3 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${colorForCategory(note.category)}`}>
          {note.category}
        </span>
        <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            onClick={() => onEdit(note)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-primary-50 hover:text-primary-600 dark:hover:bg-primary-900/30"
            aria-label={`Edit ${note.title}`}
          >
            <FiEdit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(note)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-500/10"
            aria-label={`Delete ${note.title}`}
          >
            <FiTrash2 size={15} />
          </button>
        </div>
      </div>

      <h3 className="line-clamp-1 text-base font-bold text-slate-800 dark:text-slate-100">{note.title}</h3>
      <p className="line-clamp-3 flex-1 text-sm text-slate-500 dark:text-slate-400">{note.description}</p>

      <div className="flex items-center gap-1.5 border-t border-slate-100 dark:border-slate-800 pt-3 text-xs text-slate-400">
        <FiClock size={13} />
        Updated {formatDate(note.updatedAt)}
      </div>
    </div>
  );
}
