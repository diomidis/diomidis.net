import { useState, useEffect, useCallback } from 'react';
import { useDarkMode } from './hooks/useDarkMode';
import { PageRoute, QuietPersonal } from './components/QuietPersonal';

function getRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return path === '/cv' ? 'cv' : 'home';
}

function App() {
  const { isDark, toggle } = useDarkMode();
  const [route, setRoute] = useState<PageRoute>(getRouteFromLocation);

  const navigate = useCallback((next: PageRoute) => {
    const targetPath = next === 'cv' ? '/cv' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const handlePopState = () => setRoute(getRouteFromLocation());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title =
      route === 'cv'
        ? 'CV — Diomidis Anadiotis'
        : 'Diomidis Anadiotis — Senior Software Engineer';
  }, [route]);

  return (
    <QuietPersonal
      route={route}
      isDark={isDark}
      onToggleDark={toggle}
      onNavigate={navigate}
    />
  );
}

export default App;
