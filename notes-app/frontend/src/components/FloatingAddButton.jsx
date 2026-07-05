import React from 'react';
import { FiPlus } from 'react-icons/fi';

export default function FloatingAddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-20 flex h-14 w-14 items-center justify-center rounded-full
        bg-gradient-to-br from-primary-600 to-accent-600 text-white shadow-soft transition-all duration-200
        hover:scale-105 hover:shadow-glow active:scale-95 sm:hidden"
      aria-label="Add new note"
    >
      <FiPlus size={24} />
    </button>
  );
}
