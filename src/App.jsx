import { lazy, Suspense, useEffect } from 'react';
import { Toaster } from '@/components/ui/toaster';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClientInstance } from '@/lib/query-client';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AnalyzerProvider } from '@/lib/AnalyzerContext';
import { I18nProvider } from '@/lib/i18n';
import { trackPageView } from '@/lib/journey';
import FloatingAnalyzerWidget from '@/components/FloatingAnalyzerWidget';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import AnalysisResult from './pages/AnalysisResult';
import ServiceDetail from './pages/ServiceDetail';
import CaseDetail from './pages/CaseDetail';
import Work from './pages/Work';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';

// The second design is loaded only when someone opens /v2.
const V2 = lazy(() => import('./pages/V2'));

function JourneyTracker() {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

export function AppShell() {
  return (
    <I18nProvider>
      <AnalyzerProvider>
        <QueryClientProvider client={queryClientInstance}>
          <ScrollToTop />
          <JourneyTracker />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/over-ons" element={<About />} />
            <Route path="/analyse" element={<AnalysisResult />} />
            <Route path="/diensten/:slug" element={<ServiceDetail />} />
            <Route path="/werk/:slug" element={<CaseDetail />} />
            <Route path="/work" element={<Work />} />
            <Route
              path="/v2"
              element={
                <Suspense fallback={<div style={{ minHeight: '100vh', background: '#070913' }} />}>
                  <V2 />
                </Suspense>
              }
            />
            <Route path="/algemene-voorwaarden" element={<Terms />} />
            <Route path="/privacybeleid" element={<Privacy />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
          <FloatingAnalyzerWidget />
          <Toaster />
        </QueryClientProvider>
      </AnalyzerProvider>
    </I18nProvider>
  );
}

function App() {
  return (
    <Router>
      <AppShell />
    </Router>
  );
}

export default App;
