import React from 'react';
import { FiFileText } from 'react-icons/fi';

export default function EmptyState({
  title = 'No notes yet',
  message = 'Create your first note to see it here.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-900/40 px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-500">
        <FiFileText size={26} />
      </div>
      <h3 className="text-base font-semibold text-slate-700 dark:text-slate-100">{title}</h3>
      <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">{message}</p>
      {actionLabel && (
        <button onClick={onAction} className="btn-primary mt-2">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
