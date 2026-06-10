import React from 'react';

const colors = [
  'border-sage-200 bg-sage-50 text-sage-700',
  'border-clay-200 bg-clay-50 text-clay-700',
  'border-tide-200 bg-tide-50 text-tide-700',
  'border-sun-200 bg-sun-50 text-sun-700',
];

const CategoryTag = ({ label, index = 0 }) => (
  <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${colors[index % colors.length]}`}>
    {label}
  </span>
);

export default CategoryTag;
