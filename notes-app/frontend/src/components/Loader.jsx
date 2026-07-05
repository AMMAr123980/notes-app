import React from 'react';

export default function Loader({ label = 'Loading…', size = 'md' }) {
  const dimensions = size === 'sm' ? 'h-5 w-5 border-2' : 'h-9 w-9 border-[3px]';

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-500 dark:text-slate-400">
      <span
        className={`${dimensions} animate-spin rounded-full border-primary-500/30 border-t-primary-600`}
        role="status"
        aria-label={label}
      />
      {label && <p className="text-sm">{label}</p>}
    </div>
  );
}
