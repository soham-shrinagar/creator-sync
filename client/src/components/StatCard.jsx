import React from 'react';

const toneMap = {
  brand: 'from-[#14171f] to-[#6557ff]',
  orange: 'from-[#ff5c35] to-[#f6c453]',
  teal: 'from-[#00b894] to-[#3fd0b0]',
  rose: 'from-[#6557ff] to-[#ff5c35]',
};

const StatCard = ({ label, value, sub, color = 'brand' }) => {
  const tone = toneMap[color] || toneMap.brand;

  return (
    <div className="panel relative overflow-hidden px-5 py-4 transition hover:-translate-y-1 hover:shadow-lift">
      <span className={`absolute right-4 top-4 h-12 w-12 rounded-lg bg-gradient-to-br ${tone} opacity-[0.16]`} />
      <p className="relative text-xs font-bold uppercase tracking-[0.12em] text-ink/42">{label}</p>
      <div className="mt-5 flex items-end justify-between gap-3">
        <p className={`bg-gradient-to-br ${tone} bg-clip-text text-4xl font-extrabold leading-none text-transparent`}>{value}</p>
        {sub ? <p className="max-w-[8rem] text-right text-xs leading-5 text-ink/45">{sub}</p> : null}
      </div>
    </div>
  );
};

export default StatCard;
