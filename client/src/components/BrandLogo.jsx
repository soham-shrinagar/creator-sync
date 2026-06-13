import React from 'react';

const BrandLogo = ({ compact = false, className = '' }) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    <img
      src="/creatorsync-logo.png"
      alt="CreatorSync"
      className="h-9 w-9 rounded-lg object-cover shadow-[0_8px_20px_rgba(8,7,11,0.12)]"
    />
    {!compact ? (
      <span className="text-lg font-extrabold tracking-[-0.03em] text-ink">CreatorSync</span>
    ) : null}
  </div>
);

export default BrandLogo;
