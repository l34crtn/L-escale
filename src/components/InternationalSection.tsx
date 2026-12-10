import React from 'react';
import { ArrowRight, Briefcase, Check, Globe } from 'lucide-react';
import { PageTab } from './Navbar';
import { Language, useLanguage } from '../i18n';

interface InternationalSectionProps {
  onSelectTab: (tab: PageTab) => void;
}

const INTERNATIONAL_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    introBefore: string;
    introBold: string;
    introAfter: string;
    canada: {
      kicker: string;
      title: string;
      subtitle: string;
      body: string;
      bullets: string[];
    };
    synthesisKicker: string;
    synthesisTitle: string;
    synthesisBefore: string;
    synthesisBold: string;
    ctaContact: string;
    ctaPathway: string;
  }
> = {
  fr: {
    kicker: 'Perspectives · Canada',
    title: 'Développement international',
    introBefore: 'Dans le cadre de son développement international, L’Escale souhaite s’implanter au ',
    introBold: 'Canada',
    introAfter:
      ', un pays dont les dispositifs de réinsertion présentent un intérêt particulier pour notre projet.',
    canada: {
      kicker: 'Insertion professionnelle & développement économique',
      title: 'Canada · Modèle CORCAN',
      subtitle: 'Formation professionnelle, activité économique et retour à l’emploi',
      body: 'Au Canada, nous souhaitons nous inspirer du modèle CORCAN, qui associe formation professionnelle, activité économique et réinsertion des personnes détenues. Ce modèle démontre qu’il est possible de développer une activité économiquement structurée tout en favorisant le retour à l’emploi des personnes sortant de détention. Il constitue donc une référence pour le développement de notre activité d’insertion professionnelle et de nos partenariats avec les entreprises.',
      bullets: [
        'Association entre formation professionnelle et activité économique structurée',
        'Référence directe pour notre modèle d’insertion professionnelle',
        'Inspiration pour le développement de nos partenariats avec les entreprises',
      ],
    },
    synthesisKicker: 'Cap stratégique',
    synthesisTitle: 'Une référence pour structurer notre modèle',
    synthesisBefore: 'Le choix du Canada nous permet ainsi de nous appuyer sur un modèle éprouvé pour ',
    synthesisBold:
      'l’insertion professionnelle, le développement économique et nos partenariats avec les entreprises.',
    ctaContact: 'Échanger sur notre développement',
    ctaPathway: 'Découvrir notre parcours en France',
  },
  en: {
    kicker: 'International Outlook · Canada',
    title: 'International development',
    introBefore: 'As part of its international expansion, L’Escale aims to establish operations in ',
    introBold: 'Canada',
    introAfter:
      '—a country whose reintegration frameworks are of particular relevance to our project.',
    canada: {
      kicker: 'Employment integration & economic development',
      title: 'Canada · The CORCAN Model',
      subtitle: 'Vocational training, economic activity, and return to employment',
      body: 'In Canada, we draw inspiration from the CORCAN model, which combines vocational training, structured economic activity, and the reintegration of incarcerated individuals. This model proves that it is possible to build a financially structured enterprise while actively supporting return to work for prison leavers. It serves as a key benchmark for growing our employment integration programs and corporate partnerships.',
      bullets: [
        'Combining vocational training with structured economic activity',
        'Key reference for our employment integration operations',
        'Blueprint for developing sustainable employer partnerships',
      ],
    },
    synthesisKicker: 'Strategic Direction',
    synthesisTitle: 'A proven benchmark for our growth',
    synthesisBefore: 'Choosing Canada allows us to build on a proven model for ',
    synthesisBold:
      'professional reintegration, economic development, and sustainable corporate partnerships.',
    ctaContact: 'Discuss international partnerships',
    ctaPathway: 'Explore our pathway in France',
  },
};

export const InternationalSection: React.FC<InternationalSectionProps> = ({ onSelectTab }) => {
  const { lang } = useLanguage();
  const copy = INTERNATIONAL_COPY[lang];

  return (
    <section id="international" className="py-12 lg:py-20 bg-[#f1f7ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* En-tête éditorial */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#3f981e] mb-3">
            <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{copy.kicker}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#05396c] tracking-tight text-balance leading-[1.12]">
            {copy.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#05396c]/85 leading-relaxed">
            {copy.introBefore}
            <strong className="font-bold text-[#05396c]">{copy.introBold}</strong>
            {copy.introAfter}
          </p>
        </div>

        {/* Canada - CORCAN + Synthèse */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <article className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#05396c]/10 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#05396c] text-white flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-[#3f981e] text-right">
                  {copy.canada.kicker}
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold text-[#05396c]">{copy.canada.title}</h2>
              <p className="mt-1 text-sm font-semibold text-[#3f981e]">{copy.canada.subtitle}</p>

              <p className="mt-4 text-sm sm:text-base text-[#05396c]/85 leading-relaxed">
                {copy.canada.body}
              </p>
            </div>

            <ul className="mt-6 pt-5 border-t border-[#05396c]/10 space-y-2.5 text-sm text-[#05396c]">
              {copy.canada.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 w-5 h-5 rounded-md bg-[#3f981e]/15 text-[#3f981e] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="lg:col-span-5 bg-[#05396c] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold text-[#f2ad0d] mb-2">{copy.synthesisKicker}</p>
              <h2 className="font-display text-2xl font-bold text-white leading-snug">
                {copy.synthesisTitle}
              </h2>
              <p className="mt-4 text-base text-white/90 leading-relaxed">
                {copy.synthesisBefore}
                <strong className="font-bold text-white">{copy.synthesisBold}</strong>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-4 border-t border-white/15">
              <button
                type="button"
                onClick={() => onSelectTab('contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.ctaContact}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('parcours')}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.ctaPathway}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
