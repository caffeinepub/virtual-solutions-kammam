import React from 'react';

const BRANDS = [
  { name: 'Xiaomi', color: 'bg-orange-500', textColor: 'text-white', initial: 'Mi', emoji: '📱' },
  { name: 'OnePlus', color: 'bg-red-600', textColor: 'text-white', initial: '1+', emoji: '📱' },
  { name: 'Realme', color: 'bg-yellow-500', textColor: 'text-white', initial: 'Re', emoji: '📱' },
  { name: 'Motorola', color: 'bg-blue-600', textColor: 'text-white', initial: 'Mo', emoji: '📱' },
  { name: 'Nothing', color: 'bg-gray-900', textColor: 'text-white', initial: 'N', emoji: '📱' },
  { name: 'Samsung', color: 'bg-indigo-600', textColor: 'text-white', initial: 'S', emoji: '📱' },
];

export default function BrandBadges() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
      {BRANDS.map((brand) => (
        <div
          key={brand.name}
          className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white border border-border shadow-card card-hover cursor-default"
        >
          <div className={`w-12 h-12 rounded-xl ${brand.color} flex items-center justify-center shadow-md`}>
            <span className={`font-display font-bold text-lg ${brand.textColor}`}>{brand.initial}</span>
          </div>
          <span className="font-display font-semibold text-sm text-foreground">{brand.name}</span>
        </div>
      ))}
    </div>
  );
}
