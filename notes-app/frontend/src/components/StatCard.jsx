import React from 'react';

export default function StatCard({ icon, label, value, accent = 'primary' }) {
  const accentClasses =
    accent === 'accent'
      ? 'from-accent-500 to-accent-600'
      : accent === 'emerald'
      ? 'from-emerald-500 to-emerald-600'
      : 'from-primary-500 to-primary-600';

  return (
    <div className="card-surface flex items-center gap-4 p-5">
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl2 bg-gradient-to-br ${accentClasses} text-white`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{value}</p>
        <p className="text-sm text-slate-400">{label}</p>
      </div>
    </div>
  );
}
