import React from 'react';
import { FiFileText, FiLock, FiSearch, FiZap } from 'react-icons/fi';

const points = [
  { icon: <FiLock size={16} />, text: 'JWT-secured accounts with hashed passwords' },
  { icon: <FiSearch size={16} />, text: 'Instant live search across every note' },
  { icon: <FiZap size={16} />, text: 'A dashboard built for speed and clarity' },
];

export default function AuthShowcase() {
  return (
    <div className="relative hidden w-1/2 overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-accent-600 lg:flex lg:flex-col lg:justify-between lg:p-12">
      {/* decorative glass blobs */}
      <div className="pointer-events-none absolute -left-16 -top-16 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-accent-400/30 blur-3xl" />

      <div className="relative flex items-center gap-2 text-white">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md">
          <FiFileText size={20} />
        </span>
        <span className="text-xl font-bold">Notee</span>
      </div>

      <div className="relative">
        <h2 className="max-w-sm text-3xl font-extrabold leading-tight text-white">
          Your notes, organized and always within reach.
        </h2>
        <ul className="mt-8 space-y-4">
          {points.map((p) => (
            <li key={p.text} className="flex items-center gap-3 text-white/90">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/15 backdrop-blur-md">
                {p.icon}
              </span>
              <span className="text-sm">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-white/60">© {new Date().getFullYear()} Notee. All rights reserved.</p>
    </div>
  );
}
