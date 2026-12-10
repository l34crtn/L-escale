import React, { useState } from 'react';
import { getEscaleData, ValueItem } from '../data/escaleData';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';
import { Language, useLanguage } from '../i18n';

const ValueLineIcon: React.FC<{ name: ValueItem['iconName']; className?: string }> = ({
  name,
  className = 'w-7 h-7',
}) => {
  switch (name) {
    case 'heart':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 14.5c-2.8-2.4-6-4.7-6-7.6a3.4 3.4 0 0 1 6-2.2 3.4 3.4 0 0 1 6 2.2c0 2.9-3.2 5.2-6 7.6Z" />
          <path d="M4 21h7.5l3.2 2h6.8c1.4 0 2.5 1 2.5 2.2 0 1-.8 1.8-1.9 1.8H11l-7-2.2V21Z" />
        </svg>
      );
    case 'fist':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 15V10.5a2 2 0 0 1 4 0V14" />
          <path d="M14 13.5V9a2 2 0 0 1 4 0v5" />
          <path d="M18 14V10.5a2 2 0 0 1 4 0V17c0 3.8-2.5 6.5-6 6.5h-1.5c-3.5 0-5.5-2.2-5.5-5.5v-3a2 2 0 0 1 4 0" />
          <path d="M11 23.5V28h10v-4.5" />
        </svg>
      );
    case 'smile':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="16" cy="16" r="11" />
          <path d="M11.5 13.5c.4-.8 1.3-.8 1.7 0" />
          <path d="M18.8 13.5c.4-.8 1.3-.8 1.7 0" />
          <path d="M11.5 19c1.2 2 3 3 4.5 3s3.3-1 4.5-3" />
        </svg>
      );
    case 'team':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="16" cy="8.5" r="2.5" />
          <path d="M11.5 15c0-2 2-3.5 4.5-3.5s4.5 1.5 4.5 3.5" />
          <circle cx="8" cy="19.5" r="2.2" />
          <path d="M4.5 26c0-1.8 1.6-3 3.5-3s3.5 1.2 3.5 3" />
          <circle cx="24" cy="19.5" r="2.2" />
          <path d="M20.5 26c0-1.8 1.6-3 3.5-3s3.5 1.2 3.5 3" />
        </svg>
      );
    case 'handshake':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 15l5-5 4 3h5l5-3 5 5-4 4-3-2-5 5-4-1-3-3-5-3Z" />
          <path d="M12 20l2 2M15 19l2 2M18 18l2 2" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 4l9 3.5v7.8c0 5.8-3.8 10.7-9 12.7-5.2-2-9-6.9-9-12.7V7.5L16 4Z" />
          <path d="M12 16l2.8 2.8L20.5 13" />
        </svg>
      );
    case 'progress':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 12l7-5 5 3 7-5" />
          <path d="M21 5h4v4" />
          <path d="M8 20v-4h3v4M14 20v-6h3v6M20 20v-9h3v9" />
          <path d="M5 24h18c1.5 0 3 1 3 2.2 0 1-.8 1.8-2 1.8H10l-5-1.5V24Z" />
        </svg>
      );
  }
};

const VALUES_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    subtitle: string;
    photoAlt: string;
    photoFallback: string;
    capTitle: string;
    capText: string;
  }
> = {
  fr: {
    kicker: 'Notre raison d’être',
    title: 'Nos valeurs',
    subtitle: '7 principes fondateurs',
    photoAlt: 'Échange collectif bienveillant et solidaire au sein d’un groupe d’accompagnement',
    photoFallback: 'Solidarité et écoute',
    capTitle: 'Solidarité & entraide',
    capText: 'Lutter contre l’isolement et reconstruire le lien social au quotidien.',
  },
  en: {
    kicker: 'Our purpose',
    title: 'Our values',
    subtitle: '7 founding principles',
    photoAlt: 'Supportive and caring group discussion inside a reintegration workshop',
    photoFallback: 'Solidarity and listening',
    capTitle: 'Solidarity & mutual aid',
    capText: 'Fighting isolation and rebuilding social bonds every day.',
  },
};

export const ValuesSection: React.FC = () => {
  const { lang } = useLanguage();
  const copy = VALUES_COPY[lang];
  const { valuesIntro, valuesList } = getEscaleData(lang);
  const [selectedId, setSelectedId] = useState<string>(valuesList[0].id);

  return (
    <section
      id="valeurs"
      className="relative overflow-hidden py-16 lg:py-24 bg-[#3f981e] text-white"
    >
      {/* Courbes organiques inspirées du document Nos Valeurs */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 w-[420px] h-[420px] text-[#f1f7ec]/15"
        viewBox="0 0 400 400"
        fill="none"
      >
        <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête fidèle à Nos_valeurs_-_l_Escale.pdf avec photo d'atelier collectif */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pb-12 border-b border-white/20">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
            <div className="flex items-center gap-5">
              <div className="bg-white rounded-2xl p-2.5 shrink-0">
                <BrandMark showLogotype className="w-20 h-20" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#f1f7ec]/90 uppercase tracking-wider">
                  {copy.kicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  {copy.title}
                </h2>
                <p className="text-sm text-[#f1f7ec]/90 mt-1">{copy.subtitle}</p>
              </div>
            </div>

            <p className="text-lg sm:text-xl font-semibold text-white leading-relaxed">
              {valuesIntro.vocation}
            </p>
            <p className="text-sm sm:text-base text-[#f1f7ec]/95 leading-relaxed">
              {valuesIntro.preamble}
            </p>
          </div>

          <div className="lg:col-span-5 flex">
            <figure className="relative w-full min-h-[260px] rounded-2xl overflow-hidden border border-white/25 bg-[#2f7515]">
              <SafeImage
                src="/src/assets/images/valeurs_soutien_collectif_1796808738174.jpg"
                alt={copy.photoAlt}
                className="w-full h-full object-cover"
                fallbackTitle={copy.photoFallback}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 pt-12 text-white">
                <p className="text-xs font-semibold text-[#f2ad0d]">{copy.capTitle}</p>
                <p className="text-xs sm:text-sm text-white/95 mt-0.5">{copy.capText}</p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Grille des 7 valeurs avec haut contraste sur surfaces claires */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {valuesList.map((val, index) => {
            const isSelected = val.id === selectedId;
            const isLast = index === valuesList.length - 1;
            return (
              <button
                key={val.id}
                type="button"
                onClick={() => setSelectedId(val.id)}
                className={`text-left rounded-2xl p-6 transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isLast ? 'md:col-span-2 lg:col-span-3' : ''
                } ${
                  isSelected
                    ? 'bg-white text-[#05396c] ring-2 ring-[#f2ad0d]'
                    : 'bg-[#f1f7ec] text-[#05396c] hover:bg-white'
                }`}
              >
                <div className={`flex ${isLast ? 'flex-col sm:flex-row sm:items-center' : 'flex-col'} gap-4`}>
                  <div className="flex items-center justify-between gap-4 shrink-0">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#f2ad0d] text-[#05396c]'
                          : 'bg-[#3f981e]/15 text-[#2f7515]'
                      }`}
                    >
                      <ValueLineIcon name={val.iconName} className="w-6 h-6" />
                    </div>
                    {!isLast && (
                      <span className="text-xs font-semibold text-[#05396c]/50 tabular-nums">
                        0{index + 1} / 07
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-bold text-[#05396c]">{val.title}</h3>
                      {isLast && (
                        <span className="text-xs font-semibold text-[#05396c]/50 tabular-nums">
                          07 / 07
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm sm:text-base text-[#05396c]/85 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
