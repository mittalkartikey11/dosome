import { useEffect, useState } from 'react';
import { useAuthStore } from './stores/authStore';
import OverlayShell from './components/OverlayShell';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  const { user, loading, init, subscribe } = useAuthStore();
  const [authReady, setAuthReady] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    init().then(() => setAuthReady(true));
    const unsubscribe = subscribe();
    return () => unsubscribe?.subscription.unsubscribe();
  }, []);

  if (!authReady || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  if (!user) {
    if (showSignup) {
      return <SignupPage onSwitchToLogin={() => setShowSignup(false)} />;
    }
    return <LoginPage onSwitchToSignup={() => setShowSignup(true)} />;
  }

  return (
    <>
      <OverlayShell onOpenSettings={() => setShowSettings(true)} />
      {showSettings && <SettingsPage onClose={() => setShowSettings(false)} />}
    </>
  );
}
