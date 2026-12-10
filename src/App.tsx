/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LanguageProvider } from './i18n';
import { Navbar, PageTab } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { MissionsPage } from './components/MissionsPage';
import { KeyFiguresSection } from './components/KeyFiguresSection';
import { PathwayAndPartners } from './components/PathwayAndPartners';
import { TeamSection } from './components/TeamSection';
import { ValuesSection } from './components/ValuesSection';
import { InternationalSection } from './components/InternationalSection';
import { OrientationContactSection } from './components/OrientationContactSection';
import { Footer } from './components/Footer';

const VALID_TABS: PageTab[] = [
  'accueil',
  'missions',
  'chiffres-cles',
  'parcours',
  'equipe-valeurs',
  'international',
  'contact',
];

function getTabFromHash(): PageTab {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'equipe' || hash === 'valeurs') {
    return 'equipe-valeurs';
  }
  return VALID_TABS.includes(hash as PageTab) ? (hash as PageTab) : 'accueil';
}

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>(() => getTabFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectTab = (tab: PageTab) => {
    setActiveTab(tab);
    if (window.location.hash !== `#${tab}`) {
      window.history.pushState(null, '', `#${tab}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#f1f7ec] text-[#05396c]">
        <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} />

        <main className="flex-1 flex flex-col">
          {activeTab === 'accueil' && <HomePage onSelectTab={handleSelectTab} />}
          {activeTab === 'missions' && <MissionsPage onSelectTab={handleSelectTab} />}
          {activeTab === 'chiffres-cles' && <KeyFiguresSection />}
          {activeTab === 'parcours' && <PathwayAndPartners />}
          {activeTab === 'equipe-valeurs' && (
            <>
              <TeamSection />
              <ValuesSection />
            </>
          )}
          {activeTab === 'international' && <InternationalSection onSelectTab={handleSelectTab} />}
          {activeTab === 'contact' && <OrientationContactSection />}
        </main>

        <Footer onSelectTab={handleSelectTab} />
      </div>
    </LanguageProvider>
  );
}
