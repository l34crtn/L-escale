import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SafeImage } from './SafeImage';
import { getEscaleData } from '../data/escaleData';
import { PageTab } from './Navbar';
import { Language, useLanguage } from '../i18n';

interface HomePageProps {
  onSelectTab: (tab: PageTab) => void;
}

const HOME_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    heroAlt: string;
    heroFallback: string;
    heroCapKicker: string;
    heroCapText: string;
    ambitionKicker: string;
    ambitionTitle: string;
    ambitionLink: string;
    cardCta: string;
    cards: {
      tab: PageTab;
      kicker: string;
      title: string;
      description: string;
      image: string;
      alt: string;
    }[];
  }
> = {
  fr: {
    kicker: 'Entreprise à vocation sociale · Insertion professionnelle & Coordination',
    title: 'L’Escale : faire de l’emploi un levier de réinsertion',
    lead: 'L’Escale facilite la réinsertion professionnelle des personnes sortant de détention, notamment celles confrontées à des conduites addictives, tout en proposant aux entreprises une solution de recrutement accompagnée et durable.',
    primaryCta: 'Découvrir notre activité',
    secondaryCta: 'Recruter ou orienter',
    heroAlt: 'Entretien individuel d’accueil et de préparation professionnelle à L’Escale',
    heroFallback: 'Entretien individuel à L’Escale',
    heroCapKicker: 'Accompagnement vers l’emploi · Suivi personnalisé',
    heroCapText:
      'Agir sur les conditions concrètes d’une insertion professionnelle durable, pour les candidats comme pour les employeurs.',
    ambitionKicker: 'Notre ambition',
    ambitionTitle: 'Permettre à chacun de retrouver une place dans le monde du travail',
    ambitionLink: 'Consulter les chiffres clés',
    cardCta: 'Consulter la rubrique',
    cards: [
      {
        tab: 'missions',
        kicker: 'Notre activité & Notre différence',
        title: 'Créer un lien entre deux réalités',
        description:
          'Aider les personnes sortant de détention à retrouver une stabilité par l’emploi, tout en accompagnant les entreprises dans leur recrutement et fidélisation.',
        image: '/src/assets/images/mission_equipe_coordination_1796808736999.jpg',
        alt: 'Équipe de coordination échangeant autour d’un bureau pour préparer un parcours vers l’emploi',
      },
      {
        tab: 'parcours',
        kicker: 'Nos services & Partenaires',
        title: 'Un accompagnement complet jusqu’en poste',
        description:
          'Préparation professionnelle, mise en relation, tutorat en poste, interlocuteur dédié aux entreprises et coordination avec les structures de soins.',
        image: '/src/assets/images/parcours_travail_reinsertion_1796808736777.jpg',
        alt: 'Salarié accompagné en situation de travail aux côtés d’un tuteur en atelier',
      },
      {
        tab: 'equipe-valeurs',
        kicker: 'Équipe & Éthique',
        title: 'Notre équipe et nos sept valeurs',
        description:
          'Dix professionnels réunis autour de la bienveillance, la détermination, la positivité, l’esprit d’équipe, la solidarité, la responsabilité et le progrès.',
        image: '/assets/aistudio/image_84f9001d.png',
        alt: 'Photo de l’équipe de L’Escale réunie',
      },
    ],
  },
  en: {
    kicker: 'Social-Purpose Enterprise · Employment Integration & Coordination',
    title: 'L’Escale: making employment a lever for reintegration',
    lead: 'L’Escale facilitates the professional reintegration of people leaving detention—particularly those facing addictive behaviors—while offering employers a supported, sustainable recruitment and retention solution.',
    primaryCta: 'Explore our activity',
    secondaryCta: 'Recruit or refer',
    heroAlt: 'Individual intake and job readiness interview at L’Escale',
    heroFallback: 'Individual interview at L’Escale',
    heroCapKicker: 'Employment Support · Tailored Follow-Up',
    heroCapText:
      'Acting on the concrete conditions for lasting professional integration—for both candidates and employers.',
    ambitionKicker: 'Our ambition',
    ambitionTitle: 'Enabling everyone to reclaim their place in the workforce',
    ambitionLink: 'View key figures',
    cardCta: 'Explore section',
    cards: [
      {
        tab: 'missions',
        kicker: 'Our Activity & Our Difference',
        title: 'Bridging two realities',
        description:
          'Helping people leaving detention regain stability through employment while supporting businesses with recruitment and long-term staff retention.',
        image: '/src/assets/images/mission_equipe_coordination_1796808736999.jpg',
        alt: 'Coordination team discussing around a desk to prepare an employment pathway',
      },
      {
        tab: 'parcours',
        kicker: 'Our Services & Partners',
        title: 'End-to-end support on the job',
        description:
          'Job readiness, employer matching, workplace mentoring, a dedicated employer liaison, and coordination with healthcare providers.',
        image: '/src/assets/images/parcours_travail_reinsertion_1796808736777.jpg',
        alt: 'Supported employee working alongside a workplace mentor in a workshop',
      },
      {
        tab: 'equipe-valeurs',
        kicker: 'Team & Ethics',
        title: 'Our team and seven core values',
        description:
          'Ten professionals united around benevolence, determination, positivity, team spirit, solidarity, responsibility, and progress.',
        image: '/assets/aistudio/image_84f9001d.png',
        alt: 'Group photo of the L’Escale team',
      },
    ],
  },
};

export const HomePage: React.FC<HomePageProps> = ({ onSelectTab }) => {
  const { lang } = useLanguage();
  const copy = HOME_COPY[lang];
  const { heroMetrics } = getEscaleData(lang);

  return (
    <div>
      {/* Section Hero Accueil */}
      <section className="pt-10 pb-14 lg:pt-14 lg:pb-18 border-b border-[#05396c]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Proposition éditoriale */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <div className="flex items-center gap-3 mb-5">
                <BrandMark showLogotype className="w-14 h-14 shrink-0" />
                <p className="text-xs font-semibold text-[#3f981e]">{copy.kicker}</p>
              </div>

              <h1 className="font-display font-extrabold text-[#05396c] tracking-tight text-balance leading-[1.1] text-[clamp(2.25rem,4vw,3.5rem)]">
                {copy.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-[#05396c]/80 leading-relaxed max-w-xl">
                {copy.lead}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectTab('missions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05396c]"
                >
                  {copy.primaryCta}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab('contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#05396c] bg-white hover:bg-white/80 border border-[#05396c]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05396c]"
                >
                  {copy.secondaryCta}
                </button>
              </div>
            </div>

            {/* Photographie principale */}
            <div className="lg:col-span-6 flex">
              <figure className="relative w-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-[#05396c]/10 bg-[#05396c]">
                <SafeImage
                  src="/src/assets/images/hero_entretien_accompagnement_1796808736698.jpg"
                  alt={copy.heroAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={copy.heroFallback}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05396c]/90 via-[#05396c]/55 to-transparent p-6 pt-16 text-white">
                  <p className="text-xs font-semibold text-[#f2ad0d]">{copy.heroCapKicker}</p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    {copy.heroCapText}
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Bandeau 4 chiffres repères pleine largeur */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {heroMetrics.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl p-5 border border-[#05396c]/10 flex flex-col justify-between"
              >
                <span className="font-impact text-3xl text-[#05396c] tabular-nums">
                  {item.value}
                </span>
                <p className="mt-2 text-sm text-[#05396c]/80 leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rubriques d'exploration rapide */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.ambitionKicker}</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#05396c] tracking-tight">
                {copy.ambitionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectTab('chiffres-cles')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#05396c] hover:text-[#3f981e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.ambitionLink}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {copy.cards.map((card) => (
              <article
                key={card.tab}
                className="bg-[#f1f7ec] rounded-2xl overflow-hidden border border-[#05396c]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#05396c]/10">
                    <SafeImage
                      src={card.image}
                      alt={card.alt}
                      className="w-full h-full object-cover"
                      fallbackTitle={card.title}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-[#3f981e] mb-1.5">{card.kicker}</p>
                    <h3 className="font-display text-xl font-bold text-[#05396c]">{card.title}</h3>
                    <p className="mt-2.5 text-sm text-[#05396c]/80 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <button
                    type="button"
                    onClick={() => onSelectTab(card.tab)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#05396c] hover:text-[#3f981e] transition-colors cursor-pointer"
                  >
                    {copy.cardCta}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
