import React from 'react';

const toneMap = {
  brand: 'text-ink',
  orange: 'text-clay-600',
  teal: 'text-tide-700',
  rose: 'text-sun-700',
};

const StatCard = ({ label, value, sub, color = 'brand' }) => {
  const tone = toneMap[color] || toneMap.brand;

  return (
    <div className="rounded-[1.8rem] border border-ink/10 bg-white/72 px-5 py-5 shadow-soft">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/42">{label}</p>
      <div className="mt-4 flex items-end justify-between gap-4">
        <p className={`font-display text-5xl font-semibold tracking-[-0.05em] ${tone}`}>{value}</p>
        {sub ? <p className="max-w-[9rem] text-right text-sm leading-6 text-ink/48">{sub}</p> : null}
      </div>
    </div>
  );
};

export default StatCard;
