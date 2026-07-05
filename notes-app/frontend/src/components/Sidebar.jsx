import React from 'react';
import { FiGrid, FiFileText, FiX } from 'react-icons/fi';

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed z-50 flex h-full w-64 flex-col border-r border-slate-100 dark:border-slate-800
          bg-white dark:bg-slate-900 transition-transform duration-300 lg:static lg:z-auto lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-white font-bold">
              N
            </span>
            <span className="text-lg font-bold text-slate-800 dark:text-white">Notee</span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close menu"
          >
            <FiX size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3">
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl bg-primary-50 dark:bg-primary-900/30 px-3 py-2.5 text-sm font-semibold text-primary-700 dark:text-primary-300"
          >
            <FiGrid size={18} /> Dashboard
          </a>
          <a
            href="#"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <FiFileText size={18} /> All Notes
          </a>
        </nav>

        <div className="px-6 py-5 text-xs text-slate-400">
          Notee · Notes Management System
        </div>
      </aside>
    </>
  );
}
