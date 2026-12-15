import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import HomePage from './pages/HomePage.jsx';
import MarketingLandingPage from './pages/MarketingLandingPage.jsx';
import SimpleInfoPage from './pages/SimpleInfoPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import CompleteProfilePage from './pages/CompleteProfilePage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import VerifyEmailPage from './pages/VerifyEmailPage.jsx';
import VerifySmsPage from './pages/VerifySmsPage.jsx';
import AuthActionPage from './pages/AuthActionPage.jsx';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage.jsx';
import TermsOfServicePage from './pages/TermsOfServicePage.jsx';
import SupportPage from './pages/SupportPage.jsx';
import AccountDeletionPage from './pages/AccountDeletionPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminExercisesPage from './pages/AdminExercisesPage.jsx';
import AdminUsersPage from './pages/AdminUsersPage.jsx';
import AdminUsagePage from './pages/AdminUsagePage.jsx';
import AdminReleasesPage from './pages/AdminReleasesPage.jsx';
import AdminSprintFeedbackPage from './pages/AdminSprintFeedbackPage.jsx';
import ProductUpdatesPage from './pages/ProductUpdatesPage.jsx';
import ConceptValidationPage from './pages/ConceptValidationPage.jsx';
import VerifiedSquatSharePage from './pages/VerifiedSquatSharePage.jsx';
import BlogIndexPage from './pages/BlogIndexPage.jsx';
import BlogPostPage from './pages/BlogPostPage.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { initMetaPixel, trackPageView } from './services/metaPixel.js';
import { flushWorksideEvents, trackWorksideEvent } from './services/worksideAnalytics.js';
import { useEffect, useState } from 'react';
import ConsentPreferences from './components/ConsentPreferences.jsx';
import { CONSENT_CHANGED_EVENT } from './services/consentPreferences.js';
import { trackGooglePageView } from './services/googleAnalytics.js';
import { runtimeEnvironment } from './config/runtimeEnvironment.js';

// Protected route component for admin pages
function ProtectedAdminRoute({ children }) {
  const { user, isAdmin, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-emerald-400 text-xl">Loading...</div>
      </div>
    );
  }
  
  if (!user || !isAdmin) {
    return <Navigate to="/admin" replace />;
  }
  
  return children;
}

function ProtectedMemberRoute({ children }) {
  const { user, userData, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-sage-300 text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.emailVerified && location.pathname !== '/verify-email') {
    return <Navigate to="/verify-email" replace />;
  }

  const contact = userData?.contact || {};
  const profileSetupComplete = Boolean((userData?.displayName || userData?.firstName) && (contact.phone || userData?.phone) && contact.smsOptIn === true);
  if (user.emailVerified && !profileSetupComplete && location.pathname !== '/complete-profile') {
    return <Navigate to="/complete-profile" replace />;
  }

  const needsSmsVerification = contact.smsOptIn === true && contact.smsVerificationStatus !== 'verified';
  if (user.emailVerified && needsSmsVerification && location.pathname !== '/verify-sms') {
    return <Navigate to="/verify-sms" replace />;
  }

  return children;
}

function PixelRouteTracker() {
  const location = useLocation();
  const [consentRevision, setConsentRevision] = useState(0);

  useEffect(() => {
    const handleConsentChange = () => setConsentRevision((value) => value + 1);
    window.addEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, handleConsentChange);
  }, []);

  useEffect(() => {
    initMetaPixel();
  }, []);

  useEffect(() => {
    trackPageView();
    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    const eventName = normalizedPath === '/pricing' ? 'pricing_view' : 'landing_page_view';
    void trackWorksideEvent(eventName, { route: location.pathname });
    void trackGooglePageView(location.pathname);
    void flushWorksideEvents();
  }, [location.pathname, location.search, consentRevision]);

  return null;
}

const marketingRoutes = [
  '/fitness-ai-coach',
  '/workout-plans',
  '/weight-loss',
  '/muscle-building',
  '/nutrition',
  '/fitness-challenges',
  '/features',
  '/pricing',
  '/download',
  '/ar-squats',
];

const infoRoutes = [
  '/testimonials',
  '/before-after',
  '/faq',
  '/supported-devices',
  '/billing/success',
  '/billing/cancel',
  '/account/billing',
];

const conceptRoutes = [
  '/concept/verified-challenges',
  '/concept/sagescore',
  '/concept/achievements',
  '/concept/onboarding',
];

const signedInMarketingDestinations = {
  '/features': '/dashboard',
  '/fitness-ai-coach': '/dashboard',
  '/nutrition': '/dashboard/nutrition',
  '/pricing': '/dashboard/billing',
  '/workout-plans': '/dashboard/workouts',
  '/muscle-building': '/dashboard/workouts',
  '/weight-loss': '/dashboard/progress',
  '/fitness-challenges': '/dashboard/progress',
};

function MarketingRoute({ path }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-sage-300 text-xl">Loading...</div>
      </div>
    );
  }

  if (user && signedInMarketingDestinations[path]) {
    return <Navigate to={signedInMarketingDestinations[path]} replace />;
  }

  return <MarketingLandingPage path={path} />;
}

export default function App() {
  return (
    <AuthProvider>
      {runtimeEnvironment.isStaging ? (
        <div className="fixed inset-x-0 top-0 z-[100] bg-amber-400 px-3 py-1 text-center text-xs font-bold tracking-wide text-gray-950">
          SAGESET STAGING — TEST DATA ONLY
        </div>
      ) : null}
      <PixelRouteTracker />
      <ConsentPreferences />
      <Routes>
        {/* Admin routes - no Layout wrapper */}
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route
          path="/admin/users"
          element={
            <ProtectedAdminRoute>
              <AdminUsersPage />
            </ProtectedAdminRoute>
          }
        />
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedAdminRoute>
              <AdminDashboardPage />
            </ProtectedAdminRoute>
          } 
        />
        <Route 
          path="/admin/exercises" 
          element={
            <ProtectedAdminRoute>
              <AdminExercisesPage />
            </ProtectedAdminRoute>
          } 
        />
        <Route
          path="/admin/usage"
          element={
            <ProtectedAdminRoute>
              <AdminUsagePage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/releases"
          element={
            <ProtectedAdminRoute>
              <AdminReleasesPage />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/sprint-feedback"
          element={
            <ProtectedAdminRoute>
              <AdminSprintFeedbackPage />
            </ProtectedAdminRoute>
          }
        />
        
        {/* Public routes with Layout */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/login" element={<Layout><AuthPage mode="login" /></Layout>} />
        <Route path="/signup" element={<Layout><AuthPage mode="signup" /></Layout>} />
        <Route path="/auth/action" element={<Layout><AuthActionPage /></Layout>} />
        <Route path="/verify-email" element={<Layout><VerifyEmailPage /></Layout>} />
        <Route path="/complete-profile" element={<Layout><CompleteProfilePage /></Layout>} />
        <Route path="/verify-sms" element={<Layout><VerifySmsPage /></Layout>} />
        <Route path="/share/verified-squats/:shareId" element={<Layout><VerifiedSquatSharePage /></Layout>} />
        <Route
          path="/dashboard"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="overview" /></ProtectedMemberRoute></Layout>}
        />
        <Route
          path="/dashboard/progress"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="progress" /></ProtectedMemberRoute></Layout>}
        />
        <Route
          path="/dashboard/workouts"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="workouts" /></ProtectedMemberRoute></Layout>}
        />
        <Route
          path="/dashboard/nutrition"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="nutrition" /></ProtectedMemberRoute></Layout>}
        />
        <Route
          path="/dashboard/account"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="account" /></ProtectedMemberRoute></Layout>}
        />
        <Route
          path="/dashboard/billing"
          element={<Layout><ProtectedMemberRoute><DashboardPage section="billing" /></ProtectedMemberRoute></Layout>}
        />
        {marketingRoutes.map((path) => (
          <Route
            key={path}
            path={path}
            element={<Layout><MarketingRoute path={path} /></Layout>}
          />
        ))}
        {infoRoutes.map((path) => (
          <Route
            key={path}
            path={path}
            element={<Layout><SimpleInfoPage path={path} /></Layout>}
          />
        ))}
        {conceptRoutes.map((path) => (
          <Route
            key={path}
            path={path}
            element={<Layout><ConceptValidationPage path={path} /></Layout>}
          />
        ))}
        <Route path="/blog" element={<Layout><BlogIndexPage /></Layout>} />
        <Route path="/blog/:slug" element={<Layout><BlogPostPage /></Layout>} />
        <Route path="/privacy" element={<Layout><PrivacyPolicyPage /></Layout>} />
        <Route path="/terms" element={<Layout><TermsOfServicePage /></Layout>} />
        <Route path="/support" element={<Layout><SupportPage /></Layout>} />
        <Route path="/contact" element={<Layout><SupportPage /></Layout>} />
        <Route path="/account-deletion" element={<Layout><AccountDeletionPage /></Layout>} />
        <Route path="/upcoming" element={<Layout><ProductUpdatesPage /></Layout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}
