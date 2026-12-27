import React from 'react';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import LandingPage from '../features/customer/LandingPage';
import SearchResultsPage from '../features/customer/SearchResultsPage';
import DealDetailPage from '../features/customer/DealDetailPage';
import CheckoutPage from '../features/customer/CheckoutPage';
import CustomerDashboardPage from '../features/customer/CustomerDashboardPage';
import OwnerDashboardPage from '../features/owner/OwnerDashboardPage';
import AdminDashboardPage from '../features/admin/AdminDashboardPage';
import DsaLabPage from '../features/dsa/DsaLabPage';
import AboutPage from '../features/customer/AboutPage';
import HowItWorksPage from '../features/customer/HowItWorksPage';

const DealRedirect = () => {
  const { dealId } = useParams();
  return <Navigate to={`/v1/deals/${dealId}`} replace />;
};

const CheckoutRedirect = () => {
  const { dealId } = useParams();
  return <Navigate to={`/v1/bookings/checkout/${dealId}`} replace />;
};

/**
 * RESTful route hierarchy mirroring Spring Boot backend controllers (/api/v1/*).
 */
export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      {/* Backend-aligned RESTful routes */}
      <Route path="/v1/hotels" element={<SearchResultsPage />} />
      <Route path="/v1/deals/:dealId" element={<DealDetailPage />} />
      <Route path="/v1/bookings/checkout/:dealId" element={<CheckoutPage />} />
      <Route path="/v1/bookings/my" element={<CustomerDashboardPage />} />
      <Route path="/v1/manager/deals" element={<OwnerDashboardPage />} />
      <Route path="/v1/admin/hotels" element={<AdminDashboardPage />} />
      <Route path="/v1/search/algorithms" element={<DsaLabPage />} />
      <Route path="/v1/docs/architecture" element={<HowItWorksPage />} />
      <Route path="/v1/docs/developer" element={<AboutPage />} />

      {/* Legacy redirects so old bookmarks keep working */}
      <Route path="/search" element={<Navigate to="/v1/hotels" replace />} />
      <Route path="/deals/:dealId" element={<DealRedirect />} />
      <Route path="/deal/:dealId" element={<DealRedirect />} />
      <Route path="/checkout/:dealId" element={<CheckoutRedirect />} />
      <Route path="/trips" element={<Navigate to="/v1/bookings/my" replace />} />
      <Route path="/partner" element={<Navigate to="/v1/manager/deals" replace />} />
      <Route path="/admin" element={<Navigate to="/v1/admin/hotels" replace />} />
      <Route path="/dsa-lab" element={<Navigate to="/v1/search/algorithms" replace />} />
      <Route path="/how-it-works" element={<Navigate to="/v1/docs/architecture" replace />} />
      <Route path="/about" element={<Navigate to="/v1/docs/developer" replace />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
