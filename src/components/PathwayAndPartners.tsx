import React, { useState } from 'react';
import { Check, ArrowRight, Building2, Stethoscope, Briefcase, Users, Landmark } from 'lucide-react';
import { getEscaleData } from '../data/escaleData';
import { SafeImage } from './SafeImage';
import { Language, useLanguage } from '../i18n';

const PARTNER_ICONS: Record<string, React.ReactNode> = {
  entreprises: <Building2 className="w-5 h-5" />,
  addicto: <Stethoscope className="w-5 h-5" />,
  'france-travail': <Briefcase className="w-5 h-5" />,
  interim: <ArrowRight className="w-5 h-5" />,
  reinsertion: <Users className="w-5 h-5" />,
};

const PATHWAY_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    lead: string;
    photoAlt: string;
    photoFallback: string;
    capKicker: string;
    capText: string;
    stepLabel: string;
    phaseLabel: string;
    rightTag: string;
    actionsTitle: string;
    teamNote: string;
    nextStep: string;
    partnersKicker: string;
    partnersTitle: string;
    partnersLead: string;
    partnerMissionLabel: string;
    partnerLinkLabel: string;
    employerKicker: string;
    employerTitle: string;
    employerLead: string;
    employerBullets: string[];
    employerFooter: string;
  }
> = {
  fr: {
    kicker: 'Nos services · Insertion professionnelle & coordination',
    title: 'Un parcours complet, de la préparation au suivi en poste',
    lead: 'L’Escale ne se limite pas à la mise en relation : nous accompagnons la préparation professionnelle, coordonnons le lien avec les structures de soins partenaires et assurons un tutorat suivi pendant la prise de poste.',
    photoAlt: 'Personne accompagnée travaillant dans un atelier professionnel aux côtés d’un tuteur',
    photoFallback: 'Retour à l’emploi accompagné',
    capKicker: 'Réinsertion professionnelle',
    capText: 'Passerelles concrètes vers l’activité avec France Travail et les agences d’intérim.',
    stepLabel: 'Étape',
    phaseLabel: 'Phase',
    rightTag: 'Insertion professionnelle & coordination',
    actionsTitle: 'Actions coordonnées à cette étape',
    teamNote: 'Suivi assuré par l’équipe pluridisciplinaire L’Escale',
    nextStep: 'Étape suivante',
    partnersKicker: 'Rôle de coordination · Non-substitution',
    partnersTitle: 'Coordonner sans jamais se substituer aux professionnels',
    partnersLead:
      'L’Escale se concentre sur l’insertion professionnelle et la coordination du parcours, en lien étroit avec les entreprises qui recrutent et les structures de soins et d’accompagnement partenaires.',
    partnerMissionLabel: 'Mission propre du partenaire',
    partnerLinkLabel: 'Articulation avec L’Escale',
    employerKicker: 'Solution dédiée aux employeurs',
    employerTitle: 'Un recrutement accompagné pour fidéliser vos équipes',
    employerLead:
      'Face aux difficultés de recrutement et de fidélisation, L’Escale propose aux entreprises un accompagnement opérationnel sur mesure :',
    employerBullets: [
      'Un interlocuteur unique et dédié à votre entreprise',
      'Des candidats préparés avant la prise de poste',
      'Un suivi et un tutorat continus pour faciliter l’intégration durable',
    ],
    employerFooter: 'Agir sur les conditions concrètes du maintien dans l’emploi.',
  },
  en: {
    kicker: 'Our Services · Employment Integration & Coordination',
    title: 'A complete pathway, from readiness to workplace retention',
    lead: 'L’Escale goes beyond job matching: we guide professional preparation, coordinate care with partner health providers, and deliver hands-on mentoring during onboarding.',
    photoAlt: 'Beneficiary working in a professional workshop alongside a workplace mentor',
    photoFallback: 'Supported return to work',
    capKicker: 'Professional Reintegration',
    capText: 'Concrete bridges back to employment with France Travail and staffing agencies.',
    stepLabel: 'Step',
    phaseLabel: 'Phase',
    rightTag: 'Employment integration & coordination',
    actionsTitle: 'Coordinated actions in this phase',
    teamNote: 'Follow-up provided by L’Escale’s multidisciplinary team',
    nextStep: 'Next step',
    partnersKicker: 'Coordination Role · Non-Substitution',
    partnersTitle: 'Coordinating without ever replacing specialist providers',
    partnersLead:
      'L’Escale focuses strictly on employment integration and pathway coordination, working hand-in-hand with hiring companies and partner healthcare or social support organizations.',
    partnerMissionLabel: 'Partner’s core mission',
    partnerLinkLabel: 'Coordination with L’Escale',
    employerKicker: 'Dedicated Employer Solution',
    employerTitle: 'Supported hiring to retain your teams',
    employerLead:
      'To tackle recruitment shortages and staff turnover, L’Escale offers companies tailored operational support:',
    employerBullets: [
      'A single dedicated point of contact for your company',
      'Candidates coached and prepared prior to starting work',
      'Continuous onboarding follow-up and mentoring for lasting retention',
    ],
    employerFooter: 'Acting on the practical conditions for sustainable job retention.',
  },
};

export const PathwayAndPartners: React.FC = () => {
  const { lang } = useLanguage();
  const copy = PATHWAY_COPY[lang];
  const { pathwaySteps, partnerEcosystems } = getEscaleData(lang);

  const [activeStep, setActiveStep] = useState(0);
  const [activePartnerId, setActivePartnerId] = useState(partnerEcosystems[0].id);

  const selectedStep = pathwaySteps[activeStep];
  const selectedPartner =
    partnerEcosystems.find((p) => p.id === activePartnerId) ?? partnerEcosystems[0];

  return (
    <section id="parcours" className="py-16 lg:py-24 bg-[#f1f7ec]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Partie 1 : Parcours coordonné en 4 étapes + photo de reprise d'activité */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-10">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.kicker}</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#05396c] tracking-tight text-balance">
                {copy.title}
              </h2>
              <p className="mt-4 text-base text-[#05396c]/80 leading-relaxed">{copy.lead}</p>
            </div>
            <div className="lg:col-span-6 flex">
              <figure className="relative w-full min-h-[240px] lg:min-h-[280px] rounded-2xl overflow-hidden border border-[#05396c]/10 bg-white">
                <SafeImage
                  src="/src/assets/images/parcours_travail_reinsertion_1796808736777.jpg"
                  alt={copy.photoAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={copy.photoFallback}
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05396c]/90 via-[#05396c]/45 to-transparent p-4 pt-12 text-white">
                  <p className="text-xs font-semibold text-[#f2ad0d]">{copy.capKicker}</p>
                  <p className="text-sm text-white/95 mt-0.5">{copy.capText}</p>
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Liste sélecteur des 4 étapes */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {pathwaySteps.map((step, index) => {
                const isActive = index === activeStep;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStep(index)}
                    className={`text-left p-5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#05396c] ${
                      isActive
                        ? 'bg-[#05396c] text-white border-[#05396c]'
                        : 'bg-white text-[#05396c] border-[#05396c]/10 hover:border-[#05396c]/30'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          isActive ? 'text-[#f2ad0d]' : 'text-[#3f981e]'
                        }`}
                      >
                        {copy.stepLabel} {step.number} · {step.timeframe}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold">
                      {step.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Panneau détail de l'étape active */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#05396c]/10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#05396c]/10">
                  <span className="text-xs font-semibold text-[#3f981e]">
                    {copy.phaseLabel} {selectedStep.number} · {selectedStep.timeframe}
                  </span>
                  <span className="text-xs text-[#05396c]/60">{copy.rightTag}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-[#05396c]">
                  {selectedStep.title}
                </h3>

                <p className="mt-4 text-base text-[#05396c]/80 leading-relaxed">
                  {selectedStep.description}
                </p>

                <div className="mt-8">
                  <h4 className="text-xs font-semibold text-[#05396c]/60 uppercase tracking-wider mb-4">
                    {copy.actionsTitle}
                  </h4>
                  <ul className="space-y-3">
                    {selectedStep.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-3 text-sm text-[#05396c]">
                        <span className="mt-0.5 w-5 h-5 rounded-md bg-[#3f981e]/15 text-[#3f981e] flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-[#05396c]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#05396c]/70">{copy.teamNote}</span>
                <button
                  type="button"
                  onClick={() => setActiveStep((prev) => (prev + 1) % pathwaySteps.length)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#05396c] hover:text-[#3f981e] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copy.nextStep}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Partie 2 : Réseau partenarial & Solution entreprises */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Écosystème partenarial */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-6 sm:p-8 border border-[#05396c]/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#3f981e] mb-2">{copy.partnersKicker}</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#05396c] text-balance">
                {copy.partnersTitle}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#05396c]/80 leading-relaxed">
                {copy.partnersLead}
              </p>

              {/* Sélecteur des 5 partenaires */}
              <div className="mt-6 flex flex-wrap gap-2">
                {partnerEcosystems.map((partner) => {
                  const active = partner.id === selectedPartner.id;
                  return (
                    <button
                      key={partner.id}
                      type="button"
                      onClick={() => setActivePartnerId(partner.id)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#05396c] ${
                        active
                          ? 'bg-[#f2ad0d] text-[#05396c] border-[#f2ad0d]'
                          : 'bg-[#f1f7ec] text-[#05396c] border-[#05396c]/10 hover:border-[#05396c]/30'
                      }`}
                    >
                      {PARTNER_ICONS[partner.id]}
                      <span>{partner.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Détail du partenaire sélectionné */}
              <div className="mt-6 bg-[#f1f7ec] rounded-xl p-5 sm:p-6 border border-[#05396c]/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#05396c] text-white flex items-center justify-center shrink-0">
                    {PARTNER_ICONS[selectedPartner.id]}
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#05396c]">
                      {selectedPartner.name}
                    </h4>
                    <p className="text-xs text-[#05396c]/70">{selectedPartner.examples}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#05396c]/10">
                  <div>
                    <p className="text-xs font-semibold text-[#05396c]/60 mb-1">
                      {copy.partnerMissionLabel}
                    </p>
                    <p className="text-sm text-[#05396c]/85 leading-relaxed">
                      {selectedPartner.role}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#3f981e] mb-1">
                      {copy.partnerLinkLabel}
                    </p>
                    <p className="text-sm text-[#05396c]/85 leading-relaxed">
                      {selectedPartner.escaleLink}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Encadré Solution Entreprises */}
          <div className="lg:col-span-4 bg-[#05396c] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#f2ad0d] text-[#05396c] flex items-center justify-center mb-6">
                <Landmark className="w-5 h-5" />
              </div>

              <p className="text-xs font-semibold text-[#f2ad0d] mb-2">{copy.employerKicker}</p>
              <h3 className="font-display text-2xl font-bold text-white leading-snug">
                {copy.employerTitle}
              </h3>

              <p className="mt-4 text-sm text-white/85 leading-relaxed">{copy.employerLead}</p>

              <ul className="mt-5 space-y-3 text-sm text-white/90">
                {copy.employerBullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#f2ad0d] mt-0.5 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-white/15 text-xs text-white/75">
              {copy.employerFooter}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
