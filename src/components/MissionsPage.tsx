import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { PageTab } from './Navbar';
import { Language, useLanguage } from '../i18n';

interface MissionsPageProps {
  onSelectTab: (tab: PageTab) => void;
}

const MISSIONS_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    servicesCta: string;
    contactCta: string;
    photoAlt: string;
    photoFallback: string;
    capKicker: string;
    capText: string;
    pillars: {
      kicker: string;
      title: string;
      desc: string;
      bullets: [string, string];
      dark?: boolean;
    }[];
  }
> = {
  fr: {
    kicker: 'Notre activité · Entreprise à vocation sociale',
    title: 'Créer un lien entre insertion et besoins des entreprises',
    p1: 'Nous sommes partis d’un double constat : d’un côté, les personnes sortant de détention rencontrent de nombreux obstacles pour retrouver un emploi et reconstruire une stabilité sociale. De l’autre, certaines entreprises peinent à recruter et à fidéliser.',
    p2: 'Notre différence est de ne pas nous limiter à la simple mise en relation entre un candidat et un employeur : nous agissons sur les conditions qui favorisent une insertion professionnelle durable.',
    servicesCta: 'Découvrir nos services',
    contactCta: 'Prendre contact',
    photoAlt:
      'Équipe de coordination préparant le parcours emploi et le lien avec les partenaires de soins',
    photoFallback: 'Coordination L’Escale',
    capKicker: 'Double accompagnement',
    capText:
      'Préparation des bénéficiaires, coordination avec les soins et interlocuteur dédié aux employeurs.',
    pillars: [
      {
        kicker: '01 · Pour les bénéficiaires',
        title: 'Parcours complet vers l’emploi',
        desc: 'L’Escale accompagne chaque personne dans toutes les étapes de son retour au travail pour sécuriser sa prise de poste et reconstruire sa stabilité sociale.',
        bullets: [
          'Préparation professionnelle et mise en relation ciblée',
          'Tutorat et suivi personnalisé pendant la prise de poste',
        ],
      },
      {
        kicker: '02 · Pour les entreprises',
        title: 'Recrutement accompagné et fidélisation',
        desc: 'Nous apportons une réponse concrète aux entreprises confrontées à des difficultés de recrutement et de maintien en poste.',
        bullets: [
          'Un interlocuteur dédié tout au long du recrutement',
          'Un suivi destiné à faciliter l’intégration durable des salariés',
        ],
      },
      {
        kicker: '03 · Coordination santé',
        title: 'Structures de soins partenaires',
        desc: 'Nous travaillons avec des structures de soins partenaires pour offrir un suivi médical et addictologique adapté. L’Escale ne se substitue pas à ces professionnels : elle se concentre sur l’insertion professionnelle et la coordination du parcours.',
        bullets: [
          'Orientation vers des professionnels médicaux et addictologiques',
          'Coordination globale centrée sur l’emploi durable',
        ],
        dark: true,
      },
    ],
  },
  en: {
    kicker: 'Our Activity · Social-Purpose Enterprise',
    title: 'Connecting reintegration with corporate hiring needs',
    p1: 'We started from a dual observation: on one hand, people leaving detention face major barriers in finding work and rebuilding social stability; on the other, many companies struggle to recruit and retain employees.',
    p2: 'What sets us apart is that we do not stop at matching a candidate with an employer—we actively work on the conditions that make professional integration last.',
    servicesCta: 'Explore our services',
    contactCta: 'Get in touch',
    photoAlt:
      'Coordination team preparing an employment pathway and liaison with partner care centers',
    photoFallback: 'L’Escale Coordination',
    capKicker: 'Dual support model',
    capText:
      'Candidate readiness, healthcare coordination, and a single dedicated contact for employers.',
    pillars: [
      {
        kicker: '01 · For beneficiaries',
        title: 'Full pathway to employment',
        desc: 'L’Escale supports each individual through every stage of returning to work to secure job onboarding and rebuild social stability.',
        bullets: [
          'Job readiness coaching and targeted employer matching',
          'Mentoring and personalized follow-up during onboarding',
        ],
      },
      {
        kicker: '02 · For employers',
        title: 'Supported hiring & retention',
        desc: 'We provide a practical answer to businesses experiencing recruitment bottlenecks and staff turnover.',
        bullets: [
          'One dedicated contact throughout the hiring process',
          'Ongoing follow-up designed to ensure lasting employee integration',
        ],
      },
      {
        kicker: '03 · Healthcare coordination',
        title: 'Partner care facilities',
        desc: 'We collaborate with partner care facilities so individuals receive adapted medical and addiction treatment. L’Escale never replaces these clinicians—we focus on employment integration and overall pathway coordination.',
        bullets: [
          'Referral to qualified medical and addiction specialists',
          'Holistic pathway coordination centered on sustainable work',
        ],
        dark: true,
      },
    ],
  },
};

export const MissionsPage: React.FC<MissionsPageProps> = ({ onSelectTab }) => {
  const { lang } = useLanguage();
  const copy = MISSIONS_COPY[lang];

  return (
    <section className="py-12 lg:py-16 bg-[#f1f7ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* En-tête éditorial : Le double constat */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-[#3f981e] mb-3">{copy.kicker}</p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#05396c] tracking-tight text-balance leading-[1.12]">
              {copy.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#05396c]/80 leading-relaxed">{copy.p1}</p>
            <p className="mt-3 text-base text-[#05396c]/80 leading-relaxed">{copy.p2}</p>

            <div className="mt-7 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onSelectTab('parcours')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.servicesCta}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('contact')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#05396c] bg-white hover:bg-white/80 border border-[#05396c]/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.contactCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <figure className="relative w-full min-h-[280px] lg:min-h-[380px] rounded-2xl overflow-hidden border border-[#05396c]/10 bg-white">
              <SafeImage
                src="/src/assets/images/mission_equipe_coordination_1796808736999.jpg"
                alt={copy.photoAlt}
                className="w-full h-full object-cover"
                fallbackTitle={copy.photoFallback}
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05396c]/90 via-[#05396c]/50 to-transparent p-5 pt-14 text-white">
                <p className="text-xs font-semibold text-[#f2ad0d]">{copy.capKicker}</p>
                <p className="text-sm text-white/95 mt-0.5">{copy.capText}</p>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Les 3 piliers d'action */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {copy.pillars.map((pillar) =>
            pillar.dark ? (
              <article key={pillar.kicker} className="bg-[#05396c] text-white rounded-2xl p-6 sm:p-7">
                <p className="text-xs font-semibold text-[#f2ad0d] mb-2">{pillar.kicker}</p>
                <h2 className="font-display text-xl font-bold text-white">{pillar.title}</h2>
                <p className="mt-3 text-sm text-white/85 leading-relaxed">{pillar.desc}</p>
                <ul className="mt-4 pt-4 border-t border-white/15 space-y-2 text-xs text-white/90">
                  {pillar.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#f2ad0d] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ) : (
              <article
                key={pillar.kicker}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#05396c]/10"
              >
                <p className="text-xs font-semibold text-[#3f981e] mb-2">{pillar.kicker}</p>
                <h2 className="font-display text-xl font-bold text-[#05396c]">{pillar.title}</h2>
                <p className="mt-3 text-sm text-[#05396c]/80 leading-relaxed">{pillar.desc}</p>
                <ul className="mt-4 pt-4 border-t border-[#05396c]/10 space-y-2 text-xs text-[#05396c]/85">
                  {pillar.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#3f981e] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
};
