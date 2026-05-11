import { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { getUserSettings, upsertUserSettings } from '../services/supabase/database';

export default function SettingsPage({ onClose }) {
  const { user } = useAuthStore();
  const [settings, setSettings] = useState({
    theme: 'dark',
    language: 'en',
    autoSave: true,
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function loadSettings() {
      if (user) {
        const savedSettings = await getUserSettings(user.id);
        if (savedSettings) {
          setSettings(savedSettings);
        }
      }
    }
    loadSettings();
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    setSaved(false);
    try {
      await upsertUserSettings(user.id, settings);
      setSaved(true);
    } catch (err) {
      console.error('Failed to save settings:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">Settings</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Theme</label>
            <select
              value={settings.theme}
              onChange={(e) => setSettings({ ...settings, theme: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Language</label>
            <select
              value={settings.language}
              onChange={(e) => setSettings({ ...settings, language: e.target.value })}
              className="w-full px-4 py-2 bg-gray-700 text-white rounded"
            >
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
            </select>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              checked={settings.autoSave}
              onChange={(e) => setSettings({ ...settings, autoSave: e.target.checked })}
              className="mr-2"
            />
            <label className="text-gray-300">Auto-save transcripts</label>
          </div>

          {saved && (
            <div className="text-green-400 text-sm">Settings saved!</div>
          )}

          <button
            onClick={handleSave}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
