import React, { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import FeedPage from './pages/FeedPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import MatchesPage from './pages/MatchesPage';
import DashboardPage from './pages/DashboardPage';
import MessagesPage from './pages/MessagesPage';
import RoleSelectionPage from './pages/RoleSelectionPage';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

const App = () => {
  const { user, loading } = useAuth();

  useEffect(() => {
    const handlePointerMove = (event) => {
      document.documentElement.style.setProperty('--page-cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--page-cursor-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <>
      {user ? <Navbar /> : null}
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/feed" />} />
        <Route path="/login" element={!user || loading ? <LoginPage /> : <Navigate to={user.role === 'brand' ? '/brand/dashboard' : '/creator/dashboard'} />} />
        <Route path="/onboarding/role" element={<ProtectedRoute><RoleSelectionPage /></ProtectedRoute>} />
        <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
        <Route path="/feed" element={<ProtectedRoute requireOnboarding><FeedPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute requireOnboarding><ProfilePage /></ProtectedRoute>} />
        <Route path="/profile/:userId" element={<ProtectedRoute requireOnboarding><ProfilePage /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute requireOnboarding><EditProfilePage /></ProtectedRoute>} />
        <Route path="/matches" element={<ProtectedRoute requireOnboarding><MatchesPage /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute requireOnboarding><MessagesPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute requireOnboarding><DashboardPage /></ProtectedRoute>} />
        <Route path="/brand/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/creator/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
};

export default App;
