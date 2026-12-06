import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { AboutPage } from './pages/AboutPage';
import { QuotePage } from './pages/QuotePage';
import {
  PageRoute,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from './data/poolJokerData';

const VALID_ROUTES: PageRoute[] = ['home', 'services', 'portfolio', 'about', 'quote'];

function getInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace('#', '').toLowerCase();
  if (VALID_ROUTES.includes(rawHash as PageRoute)) {
    return rawHash as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [preselectedService, setPreselectedService] = useState<
    string | undefined
  >(undefined);
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);
  const [lightboxList, setLightboxList] = useState<PortfolioItem[]>(
    PORTFOLIO_ITEMS
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageRoute, serviceHint?: string) => {
    if (serviceHint) {
      setPreselectedService(serviceHint);
    }
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const nextHash = `#${page}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInspectPhoto = (
    item: PortfolioItem,
    list: PortfolioItem[] = PORTFOLIO_ITEMS
  ) => {
    setLightboxList(list);
    setLightboxItem(item);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#111827]">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onInspectPhoto={(item) => handleInspectPhoto(item, PORTFOLIO_ITEMS)}
          />
        )}
        {currentPage === 'services' && (
          <ServicesPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'portfolio' && (
          <PortfolioPage
            onNavigate={handleNavigate}
            onInspectPhoto={handleInspectPhoto}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'quote' && (
          <QuotePage preselectedService={preselectedService} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <LightboxModal
        item={lightboxItem}
        items={lightboxList}
        onClose={() => setLightboxItem(null)}
        onSelect={(item) => setLightboxItem(item)}
        onRequestQuote={(serviceHint) => handleNavigate('quote', serviceHint)}
      />
    </div>
  );
}
