import React, { useState } from 'react';
import { getEscaleData, TeamMember } from '../data/escaleData';
import { SafeImage } from './SafeImage';
import { Language, useLanguage } from '../i18n';

type TeamFilter = 'all' | TeamMember['pole'];

const TEAM_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    photoAlt: string;
    photoFallback: string;
    capTitle: string;
    capText: string;
    orgTitle: string;
    orgSubtitle: string;
    filterAria: string;
    filters: { id: TeamFilter; label: string }[];
  }
> = {
  fr: {
    kicker: 'Gouvernance & Expertises · 10 professionnels réunis',
    title: 'Une équipe pluridisciplinaire au service de chaque parcours',
    p1: 'L’Escale rassemble des compétences complémentaires en direction d’établissement, ressources humaines, coordination du parcours patient, qualité et gestion des risques, ingénierie biomédicale, ergonomie, recherche clinique, data science et biostatistiques.',
    p2: 'Cette diversité garantit un accompagnement structuré, évalué scientifiquement et profondément humain dès la sortie de détention.',
    photoAlt: 'Photo de l’équipe fondatrice de L’Escale réunie',
    photoFallback: 'Équipe L’Escale',
    capTitle: 'L’équipe L’Escale',
    capText: 'Dix spécialités réunies pour coordonner les soins, la qualité et la réinsertion.',
    orgTitle: 'Organisation et rôles de l’équipe',
    orgSubtitle: 'Filtrez par pôle d’expertise pour consulter les fonctions au sein de la structure.',
    filterAria: 'Filtrer les membres de l’équipe',
    filters: [
      { id: 'all', label: 'Toute l’équipe (10)' },
      { id: 'direction', label: 'Direction & RH' },
      { id: 'soins-qualite', label: 'Parcours, Qualité & Ergonomie' },
      { id: 'recherche-donnees', label: 'Recherche & Données' },
    ],
  },
  en: {
    kicker: 'Governance & Expertise · 10 Professionals United',
    title: 'A multidisciplinary team supporting every pathway',
    p1: 'L’Escale brings together complementary expertise in executive management, human resources, patient pathway coordination, quality and risk management, biomedical engineering, ergonomics, clinical research, data science, and biostatistics.',
    p2: 'This diversity ensures structured, evidence-based, and deeply humane guidance from the moment a person leaves detention.',
    photoAlt: 'Group photo of the founding L’Escale team',
    photoFallback: 'L’Escale Team',
    capTitle: 'The L’Escale Team',
    capText: 'Ten specialists united to coordinate care, quality, and workforce reintegration.',
    orgTitle: 'Team structure and roles',
    orgSubtitle: 'Filter by area of expertise to explore individual roles across our organization.',
    filterAria: 'Filter team members',
    filters: [
      { id: 'all', label: 'Full team (10)' },
      { id: 'direction', label: 'Management & HR' },
      { id: 'soins-qualite', label: 'Pathway, Quality & Ergonomics' },
      { id: 'recherche-donnees', label: 'Research & Data' },
    ],
  },
};

export const TeamSection: React.FC = () => {
  const [filter, setFilter] = useState<TeamFilter>('all');
  const { lang } = useLanguage();
  const copy = TEAM_COPY[lang];
  const { teamMembers } = getEscaleData(lang);

  const visibleMembers =
    filter === 'all' ? teamMembers : teamMembers.filter((member) => member.pole === filter);

  return (
    <section id="equipe" className="py-12 lg:py-20 bg-[#f1f7ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* En-tête + photo officielle de l'équipe */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.kicker}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#05396c] tracking-tight text-balance leading-[1.12]">
              {copy.title}
            </h1>
            <p className="mt-5 text-base text-[#05396c]/80 leading-relaxed">{copy.p1}</p>
            <p className="mt-4 text-sm text-[#05396c]/75 leading-relaxed">{copy.p2}</p>
          </div>

          <div className="lg:col-span-7 flex">
            <figure className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-[#05396c]/15 bg-white">
              <SafeImage
                src="/assets/aistudio/image_84f9001d.png"
                alt={copy.photoAlt}
                className="w-full h-full object-cover object-center"
                fallbackTitle={copy.photoFallback}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05396c]/90 via-[#05396c]/40 to-transparent p-5 pt-14 text-white">
                <p className="text-xs font-semibold text-[#f2ad0d]">{copy.capTitle}</p>
                <p className="text-sm text-white/95 mt-0.5">{copy.capText}</p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Filtres par pôle + grille des membres */}
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#05396c]/10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#05396c]/10">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#05396c]">{copy.orgTitle}</h2>
              <p className="text-sm text-[#05396c]/70 mt-1">{copy.orgSubtitle}</p>
            </div>

            <div
              role="tablist"
              aria-label={copy.filterAria}
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#f1f7ec] rounded-lg border border-[#05396c]/10"
            >
              {copy.filters.map((item) => {
                const isActive = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(item.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#05396c] text-white'
                        : 'text-[#05396c]/75 hover:text-[#05396c]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleMembers.map((member) => {
              const initials = `${member.firstName.charAt(0)}${member.lastName.charAt(0)}`;
              return (
                <article
                  key={member.id}
                  className="bg-[#f1f7ec] rounded-xl p-5 border border-[#05396c]/10 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#05396c] text-white font-display font-bold text-sm flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#3f981e] mb-0.5">
                      {member.poleLabel}
                    </p>
                    <h3 className="font-display text-base font-bold text-[#05396c] leading-snug">
                      {member.firstName} <span className="uppercase">{member.lastName}</span>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#05396c]/80 leading-snug">
                      {member.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
