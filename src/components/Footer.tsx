import React from 'react';
import { BrandMark } from './BrandMark';
import { PageTab } from './Navbar';
import { Language, useLanguage } from '../i18n';

interface FooterProps {
  onSelectTab: (tab: PageTab) => void;
}

const FOOTER_COPY: Record<
  Language,
  {
    tagline: string;
    navLabel: string;
    links: { tab: PageTab; label: string }[];
    htmlVersion: string;
  }
> = {
  fr: {
    tagline: 'Entreprise à vocation sociale · Faire de l’emploi un levier de réinsertion',
    navLabel: 'Liens de pied de page',
    links: [
      { tab: 'accueil', label: 'Accueil' },
      { tab: 'missions', label: 'Missions' },
      { tab: 'chiffres-cles', label: 'Chiffres clés' },
      { tab: 'parcours', label: 'Parcours' },
      { tab: 'equipe-valeurs', label: 'Équipe & Valeurs' },
      { tab: 'international', label: 'International' },
      { tab: 'contact', label: 'Contact' },
    ],
    htmlVersion: 'Version fichier HTML unique',
  },
  en: {
    tagline: 'Social-purpose enterprise · Making employment a lever for reintegration',
    navLabel: 'Footer links',
    links: [
      { tab: 'accueil', label: 'Home' },
      { tab: 'missions', label: 'Mission' },
      { tab: 'chiffres-cles', label: 'Key Figures' },
      { tab: 'parcours', label: 'Pathway' },
      { tab: 'equipe-valeurs', label: 'Team & Values' },
      { tab: 'international', label: 'International' },
      { tab: 'contact', label: 'Contact' },
    ],
    htmlVersion: 'Single-file HTML version',
  },
};

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const { lang } = useLanguage();
  const copy = FOOTER_COPY[lang];

  return (
    <footer className="bg-[#05396c] text-white py-10 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('accueil')}
          className="flex items-center gap-3 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
        >
          <BrandMark variant="light" className="w-8 h-8 shrink-0" />
          <div>
            <p className="font-display font-bold text-base text-white">L’Escale</p>
            <p className="text-xs text-white/75">{copy.tagline}</p>
          </div>
        </button>

        <div className="flex flex-col items-start md:items-end gap-3">
          <nav aria-label={copy.navLabel} className="flex flex-wrap items-center gap-5 text-xs text-white/80">
            {copy.links.map((item) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => onSelectTab(item.tab)}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/lescale-site-vitrine.html"
              download="lescale-site-vitrine.html"
              className="text-xs text-white/80 hover:text-white underline underline-offset-4 transition-colors"
            >
              {copy.htmlVersion}
            </a>
            <a
              href="mailto:lescale.crea@gmail.com"
              className="text-xs font-semibold text-[#f2ad0d] hover:underline underline-offset-4"
            >
              lescale.crea@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
