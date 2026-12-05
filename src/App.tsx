import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { TradeCatProvider } from './context/TradeCatContext';
import { CheckFlowProvider } from './context/CheckFlowContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './layout/Layout';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { WhatWeCheckPage } from './pages/WhatWeCheckPage';
import { CheckPage } from './pages/CheckPage';
import { CheckStepPage } from './pages/CheckStepPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';
import { SettingsPage } from './pages/SettingsPage';
import { DashboardPage } from './pages/DashboardPage';
import { ShipmentPage } from './pages/ShipmentPage';
import { RequireAuth } from './features/auth/RequireAuth';

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <AuthProvider>
          <TradeCatProvider>
            <CheckFlowProvider>
              <Routes>
                <Route element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="how-it-works" element={<HowItWorksPage />} />
                  <Route path="what-we-check" element={<WhatWeCheckPage />} />
                  {/* The check workflow is for signed-in users only. */}
                  <Route element={<RequireAuth />}>
                    <Route path="check" element={<CheckPage />} />
                    <Route path="check/:step" element={<CheckStepPage />} />
                  </Route>
                  <Route path="sign-in" element={<SignInPage />} />
                  <Route path="sign-up" element={<SignUpPage />} />
                  <Route path="dashboard" element={<DashboardPage />} />
                  <Route path="shipments/:id" element={<ShipmentPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </CheckFlowProvider>
          </TradeCatProvider>
        </AuthProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
