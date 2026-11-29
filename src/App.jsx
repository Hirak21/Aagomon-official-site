import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MarketingShell } from '@/components/marketing/MarketingShell';

const LandingPage = lazy(() => import('@/pages/LandingPage'));
const ProductPage = lazy(() => import('@/pages/marketing/ProductPage'));
const WorkflowPage = lazy(() => import('@/pages/marketing/WorkflowPage'));
const PricingPage = lazy(() => import('@/pages/marketing/PricingPage'));
const ContactPage = lazy(() => import('@/pages/marketing/ContactPage'));
const LegalPage = lazy(() => import('@/pages/marketing/LegalPage'));

const PageLoader = () => (
  <div className="flex min-h-[40vh] items-center justify-center text-sm font-medium text-muted-foreground">
    Loading…
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/product"
            element={(
              <MarketingShell>
                <ProductPage />
              </MarketingShell>
            )}
          />
          <Route
            path="/workflow"
            element={(
              <MarketingShell>
                <WorkflowPage />
              </MarketingShell>
            )}
          />
          <Route
            path="/pricing"
            element={(
              <MarketingShell>
                <PricingPage />
              </MarketingShell>
            )}
          />
          <Route
            path="/contact"
            element={(
              <MarketingShell>
                <ContactPage />
              </MarketingShell>
            )}
          />
          <Route
            path="/privacy"
            element={(
              <MarketingShell>
                <LegalPage kind="privacy" />
              </MarketingShell>
            )}
          />
          <Route
            path="/terms"
            element={(
              <MarketingShell>
                <LegalPage kind="terms" />
              </MarketingShell>
            )}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
