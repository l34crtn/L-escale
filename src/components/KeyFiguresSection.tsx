import React, { useState } from 'react';
import { getEscaleData } from '../data/escaleData';
import { SafeImage } from './SafeImage';
import { Language, useLanguage } from '../i18n';

type FilterTab = 'all' | 'contexte' | 'modele';

const FIGURES_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    filterLabel: string;
    tabs: { id: FilterTab; label: string }[];
    contextBadge: string;
    modelBadge: string;
    sourcePrefix: string;
    photoAlt: string;
    photoFallback: string;
    bannerKicker: string;
    bannerTitle: string;
    bannerDesc: string;
  }
> = {
  fr: {
    kicker: 'Données de cadrage · Modèle L’Escale',
    title: 'Chiffres clés et réalité du besoin',
    lead: 'L’Escale répond à un double constat : les obstacles à l’emploi après une détention et les difficultés de recrutement et de fidélisation des entreprises.',
    filterLabel: 'Filtrer les chiffres clés',
    tabs: [
      { id: 'all', label: 'Vue d’ensemble' },
      { id: 'contexte', label: 'Contexte Santé-Justice' },
      { id: 'modele', label: 'Modèle L’Escale' },
    ],
    contextBadge: 'Contexte national',
    modelBadge: 'Dispositif L’Escale',
    sourcePrefix: 'Source :',
    photoAlt: 'Entretien d’accompagnement individuel dans les locaux de L’Escale',
    photoFallback: 'Accompagnement individuel',
    bannerKicker: 'De la statistique à l’insertion durable',
    bannerTitle: 'Faire de l’emploi un véritable levier de réinsertion',
    bannerDesc:
      'Derrière ces indicateurs nationaux se trouvent des personnes prêtes à retrouver une stabilité sociale par le travail. Grâce à la préparation professionnelle, au tutorat en poste et à la coordination avec les structures de soins partenaires, L’Escale agit sur les conditions d’une insertion professionnelle durable.',
  },
  en: {
    kicker: 'Key Data · The L’Escale Model',
    title: 'Key figures and the reality of the need',
    lead: 'L’Escale addresses a dual reality: barriers to employment following detention, and corporate recruitment and retention challenges.',
    filterLabel: 'Filter key figures',
    tabs: [
      { id: 'all', label: 'Overview' },
      { id: 'contexte', label: 'Health-Justice Context' },
      { id: 'modele', label: 'L’Escale Model' },
    ],
    contextBadge: 'National context',
    modelBadge: 'L’Escale framework',
    sourcePrefix: 'Source:',
    photoAlt: 'One-on-one support interview at L’Escale premises',
    photoFallback: 'Individual support',
    bannerKicker: 'From statistics to lasting reintegration',
    bannerTitle: 'Making employment a genuine lever for reintegration',
    bannerDesc:
      'Behind these national indicators are individuals ready to regain social stability through work. Through job readiness, workplace mentoring, and coordination with partner care centers, L’Escale acts on the conditions for lasting professional integration.',
  },
};

export const KeyFiguresSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterTab>('all');
  const { lang } = useLanguage();
  const copy = FIGURES_COPY[lang];
  const { keyFigures } = getEscaleData(lang);

  const visibleFigures =
    filter === 'all' ? keyFigures : keyFigures.filter((item) => item.category === filter);

  return (
    <section id="chiffres-cles" className="py-16 lg:py-20 bg-white border-b border-[#05396c]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#05396c] tracking-tight text-balance">
              {copy.title}
            </h2>
            <p className="mt-3 text-base text-[#05396c]/75 leading-relaxed">{copy.lead}</p>
          </div>

          {/* Contrôle segmenté interactif */}
          <div
            role="tablist"
            aria-label={copy.filterLabel}
            className="inline-flex items-center gap-1 p-1 bg-[#f1f7ec] rounded-lg border border-[#05396c]/10 self-start lg:self-auto"
          >
            {copy.tabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#05396c] ${
                    selected
                      ? 'bg-[#05396c] text-white'
                      : 'text-[#05396c]/75 hover:text-[#05396c]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grille des chiffres clés */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleFigures.map((fig) => (
            <article
              key={fig.id}
              className="bg-[#f1f7ec] rounded-2xl p-6 border border-[#05396c]/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#05396c]/65 mb-4">
                  <span>
                    {fig.category === 'contexte' ? copy.contextBadge : copy.modelBadge}
                  </span>
                  <span>{fig.unit}</span>
                </div>

                <div className="flex items-baseline gap-2">
                  <span
                    className={`font-impact text-4xl sm:text-5xl tabular-nums ${
                      fig.category === 'contexte' ? 'text-[#05396c]' : 'text-[#3f981e]'
                    }`}
                  >
                    {fig.value}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#05396c] leading-snug">
                  {fig.label}
                </h3>
              </div>

              <div className="mt-4 pt-4 border-t border-[#05396c]/10 space-y-2.5">
                <p className="text-sm text-[#05396c]/80 leading-relaxed">{fig.context}</p>
                <p className="text-xs font-medium text-[#05396c]/60">
                  {copy.sourcePrefix} {fig.source}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mise en perspective humaine */}
        <div className="mt-12 bg-[#05396c] text-white rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 min-h-[240px]">
            <SafeImage
              src="/src/assets/images/hero_entretien_accompagnement_1796808736698.jpg"
              alt={copy.photoAlt}
              className="w-full h-full object-cover"
              fallbackTitle={copy.photoFallback}
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#f2ad0d] mb-2">{copy.bannerKicker}</p>
            <h3 className="font-display text-2xl font-bold text-white">{copy.bannerTitle}</h3>
            <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">
              {copy.bannerDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
