'use client';

import React from 'react';
import { EquipementData } from '@/lib/api';
import { useLanguage } from './LanguageContext';
import { Wifi, Waves, Car, Snowflake, Tv, Utensils, Sun, Zap, ShieldCheck, Flame, Shirt, CheckCircle2 } from 'lucide-react';

const ICON_MAP: Record<string, React.ElementType> = {
  wifi: Wifi,
  waves: Waves,
  car: Car,
  snowflake: Snowflake,
  tv: Tv,
  utensils: Utensils,
  sun: Sun,
  zap: Zap,
  'shield-check': ShieldCheck,
  flame: Flame,
  shirt: Shirt,
};

export const PropertyAmenities: React.FC<{ equipements: EquipementData[] }> = ({ equipements }) => {
  const { localizeAmenity } = useLanguage();

  if (!equipements || equipements.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {equipements.map((eq) => {
        const IconComponent = ICON_MAP[eq.icon_name] || CheckCircle2;
        const localizedName = localizeAmenity(eq.slug, eq.nom);
        return (
          <div key={eq.id} className="flex items-center gap-2.5 p-3 rounded-none bg-slate-50 border border-slate-200 text-slate-800">
            <IconComponent className="w-4 h-4 text-brand-500 shrink-0" />
            <span className="text-xs font-semibold">{localizedName}</span>
          </div>
        );
      })}
    </div>
  );
};
