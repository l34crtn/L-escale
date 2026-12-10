import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Language, useLanguage } from '../i18n';

export type PageTab =
  | 'accueil'
  | 'missions'
  | 'chiffres-cles'
  | 'parcours'
  | 'equipe-valeurs'
  | 'international'
  | 'contact';

interface NavbarProps {
  activeTab: PageTab;
  onSelectTab: (tab: PageTab) => void;
}

const NAV_TABS: Record<Language, { id: PageTab; label: string }[]> = {
  fr: [
    { id: 'accueil', label: 'Accueil' },
    { id: 'missions', label: 'Missions' },
    { id: 'chiffres-cles', label: 'Chiffres clés' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'equipe-valeurs', label: 'Équipe & Valeurs' },
    { id: 'international', label: 'International' },
  ],
  en: [
    { id: 'accueil', label: 'Home' },
    { id: 'missions', label: 'Mission' },
    { id: 'chiffres-cles', label: 'Key Figures' },
    { id: 'parcours', label: 'Pathway' },
    { id: 'equipe-valeurs', label: 'Team & Values' },
    { id: 'international', label: 'International' },
  ],
};

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, setLang } = useLanguage();

  const handleNav = (tab: PageTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const tabs = NAV_TABS[lang];
  const contactLabel = lang === 'fr' ? 'Nous contacter' : 'Contact us';

  return (
    <header className="sticky top-0 z-40 bg-[#f1f7ec]/95 backdrop-blur-sm border-b border-[#05396c]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1 : Logo + Nom (retour à l'accueil) */}
        <a
          href="#accueil"
          onClick={(e) => {
            e.preventDefault();
            handleNav('accueil');
          }}
          aria-label={lang === 'fr' ? 'L’Escale — Retour à l’accueil' : 'L’Escale — Back to home'}
          className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#05396c] hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05396c] rounded cursor-pointer"
        >
          <BrandMark className="w-8 h-8 shrink-0 pointer-events-none" />
          <span className="font-display pointer-events-none">L’Escale</span>
        </a>

        {/* Zone 2 : Onglets de navigation */}
        <nav
          aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
          className="hidden md:flex items-center gap-4 lg:gap-5 text-sm font-medium"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNav(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#05396c] rounded ${
                  isActive
                    ? 'text-[#05396c] font-semibold'
                    : 'text-[#05396c]/75 hover:text-[#05396c]'
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#f2ad0d] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3 : Sélecteur FR/EN + Action principale + menu mobile */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={lang === 'fr' ? 'Choisir la langue' : 'Select language'}
            className="inline-flex items-center gap-0.5 p-0.5 bg-white border border-[#05396c]/15 rounded-lg shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#05396c]/60 ml-1.5 mr-0.5 hidden sm:block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                lang === 'fr'
                  ? 'bg-[#05396c] text-white'
                  : 'text-[#05396c]/70 hover:text-[#05396c]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#05396c] text-white'
                  : 'text-[#05396c]/70 hover:text-[#05396c]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#05396c] ${
              activeTab === 'contact'
                ? 'bg-[#05396c] text-white'
                : 'bg-[#f2ad0d] hover:bg-[#e09f09] text-[#05396c]'
            }`}
          >
            {contactLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? lang === 'fr'
                  ? 'Fermer le menu'
                  : 'Close menu'
                : lang === 'fr'
                ? 'Ouvrir le menu'
                : 'Open menu'
            }
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#05396c] hover:bg-[#05396c]/5 transition-colors focus-visible:outline-2 focus-visible:outline-[#05396c]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#05396c]/10 bg-[#f1f7ec] px-4 py-4 space-y-1">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNav(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`block w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#05396c] text-white font-semibold'
                    : 'text-[#05396c] font-medium hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-[#05396c] bg-[#f2ad0d] hover:bg-[#e09f09] rounded-lg transition-colors"
            >
              {contactLabel}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
