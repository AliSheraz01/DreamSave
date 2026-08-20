import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { TestnetBanner } from './components/layout/TestnetBanner';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';

// Pages
import { LandingPage } from './pages/Landing';
import { DashboardPage } from './pages/Dashboard';
import { CirclesPage } from './pages/Circles';
import { CircleDetailPage } from './pages/CircleDetail';
import { CreateCirclePage } from './pages/CreateCircle';
import { InvitePage } from './pages/Invite';
import { DreamsPage } from './pages/Dreams';
import { PaymentsPage } from './pages/Payments';
import { WalletPage } from './pages/Wallet';
import { FriendsPage } from './pages/Friends';
import { SettingsPage } from './pages/Settings';
import { AdminPage } from './pages/Admin';

const ProtectedLayout: React.FC = () => {
  const { user, loginWithGoogle } = useApp();

  // Auto-login with embedded user if visiting app pages directly for frictionless testing
  React.useEffect(() => {
    if (!user) {
      loginWithGoogle();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-ivory-100 flex flex-col selection:bg-brand-100">
      <TestnetBanner />
      <div className="flex flex-1 min-h-[calc(100vh-37px)]">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-6">
          <Header />
          <main className="flex-1">
            <Outlet />
          </main>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Landing */}
          <Route path="/" element={<LandingPage />} />

          {/* Main App Routes with Sidebar & Header */}
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/circles" element={<CirclesPage />} />
            <Route path="/circle/:id" element={<CircleDetailPage />} />
            <Route path="/create-circle" element={<CreateCirclePage />} />
            <Route path="/invite/:id" element={<InvitePage />} />
            <Route path="/dreams" element={<DreamsPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/friends" element={<FriendsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Route>

          {/* Catch-all fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
