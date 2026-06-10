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
    <div className="panel px-5 py-4">
      <p className="text-xs text-ink/45">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-3">
        <p className={`font-display text-3xl font-semibold tracking-[-0.03em] ${tone}`}>{value}</p>
        {sub ? <p className="max-w-[8rem] text-right text-xs leading-5 text-ink/45">{sub}</p> : null}
      </div>
    </div>
  );
};

export default StatCard;
