import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiFileText } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 dark:bg-slate-950 px-6 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white">
        <FiFileText size={28} />
      </span>
      <h1 className="text-6xl font-extrabold text-slate-800 dark:text-slate-100">404</h1>
      <p className="max-w-sm text-slate-500 dark:text-slate-400">
        The page you're looking for doesn't exist, or may have been moved.
      </p>
      <Link to="/" className="btn-primary mt-2">
        <FiArrowLeft size={16} /> Back to safety
      </Link>
    </div>
  );
}
