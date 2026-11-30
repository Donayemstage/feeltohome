'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';
import { useFavorites } from './FavoritesContext';
import { LogementData, formatImageUrl } from '@/lib/api';

export const ListingCard: React.FC<{ listing: LogementData; priority?: boolean }> = ({ listing, priority = false }) => {
  const { t, localizeListing } = useLanguage();
  const { isSaved, toggleFavorite } = useFavorites();
  
  const localized = localizeListing(listing);
  const saved = isSaved(localized.slug);

  const rawUrl = localized.photos && localized.photos.length > 0 ? localized.photos[0].url : undefined;
  const photoUrl = formatImageUrl(rawUrl);

  const numericPrice = typeof localized.prix_par_nuit === 'number'
    ? localized.prix_par_nuit
    : parseFloat(String(localized.prix_par_nuit));

  return (
    <article className="bg-white rounded-none overflow-hidden border border-slate-300 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col group">
      {/* Image Container with Square Borders */}
      <div className="relative h-52 w-full bg-slate-100 overflow-hidden rounded-none">
        <Link
          href={`/logements/${localized.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block absolute inset-0 z-0"
        >
          <Image
            src={photoUrl}
            alt={localized.nom || 'Logement FeelToHome'}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500 rounded-none"
            priority={priority}
          />
        </Link>
        {/* Type Badge (Square) */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-none text-xs font-bold text-slate-800 shadow-xs border border-slate-200 pointer-events-none z-10">
          {t.propertyTypes[localized.type as keyof typeof t.propertyTypes] || localized.type_display || localized.type}
        </div>
        {/* Demo Badge (Square) */}
        <div className="absolute top-3 right-3 bg-amber-500 text-white px-2.5 py-0.5 rounded-none text-[10px] font-extrabold uppercase tracking-wider shadow-xs pointer-events-none z-10">
          {t.catalog.demoBadge}
        </div>
        {/* Favoriting button (Square) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(localized.slug);
          }}
          className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-none bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-600 hover:text-red-500 transition-colors shadow-xs border border-slate-200 focus:outline-none focus:ring-1 focus:ring-brand-500 cursor-pointer"
          aria-label={saved ? t.detail.removeFromFavorites : t.detail.addToFavorites}
          title={saved ? t.detail.removeFromFavorites : t.detail.addToFavorites}
        >
          <i className={`${saved ? 'fa-solid text-red-500' : 'fa-regular text-slate-600'} fa-heart text-sm`}></i>
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Location with FontAwesome icon */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1 font-medium">
            <i className="fa-solid fa-location-dot text-brand-500 text-xs shrink-0"></i>
            <span className="truncate">{localized.ville}{localized.quartier ? ` • ${localized.quartier}` : ''}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
            <Link
              href={`/logements/${localized.slug}`}
              className="hover:underline focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              {localized.nom}
            </Link>
          </h3>

          {/* Capacity Specs with FontAwesome icons */}
          <div className="flex items-center gap-3 pt-2 text-xs text-slate-600 font-medium">
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-users text-brand-500 text-xs"></i> {localized.capacite} {t.detail.capacity}
            </span>
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-bed text-brand-500 text-xs"></i> {localized.nombre_chambres} {t.detail.bedrooms}
            </span>
            <span className="flex items-center gap-1">
              <i className="fa-solid fa-bath text-brand-500 text-xs"></i> {localized.nombre_salles_bain} {t.detail.bathrooms}
            </span>
          </div>
        </div>

        {/* Footer info: Price & Action CTA */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-lg font-extrabold text-brand-600">
              {numericPrice.toLocaleString('fr-FR')} {localized.devise || 'XAF'}
            </span>
            <span className="text-xs text-slate-500 font-normal"> {t.catalog.perNight}</span>
          </div>

          <Link
            href={`/logements/${localized.slug}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 group-hover:bg-brand-500 text-slate-700 group-hover:text-white rounded-none text-xs font-semibold transition-all border border-slate-200 group-hover:border-brand-500"
          >
            <span>{t.catalog.viewListing}</span>
            <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
      </div>
    </article>
  );
};
