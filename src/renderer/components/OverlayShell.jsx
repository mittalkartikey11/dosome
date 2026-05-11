import { useAuthStore } from '../stores/authStore';

export default function OverlayShell({ onOpenSettings }) {
  const { user, logout } = useAuthStore();

  return (
    <div className="w-full h-full bg-gray-900/90 backdrop-blur-md rounded-lg shadow-2xl border border-gray-700 flex flex-col">
      {/* Toolbar */}
      <div className="h-10 bg-gray-800/80 rounded-t-lg flex items-center justify-between px-4 drag-region">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 cursor-pointer"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 cursor-pointer"></div>
          <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 cursor-pointer"></div>
        </div>
        <div className="text-gray-400 text-sm font-medium">Assistant</div>
        <div className="flex items-center gap-3">
          <span className="text-gray-500 text-xs">{user?.email}</span>
          <button onClick={onOpenSettings} className="text-gray-400 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button onClick={logout} className="text-gray-400 hover:text-red-400 transition-colors text-sm">
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex gap-4 p-4 overflow-hidden">
        {/* Left Panel - Transcript */}
        <div className="flex-1 bg-gray-800/50 rounded-lg p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-gray-500 animate-pulse"></div>
            <span className="text-gray-400 text-sm font-medium">Transcript</span>
          </div>
          <div className="flex-1 text-gray-500 text-sm italic">
            Transcript will appear here...
          </div>
        </div>

        {/* Right Panel - AI Answer */}
        <div className="flex-1 bg-gray-800/50 rounded-lg p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-gray-400 text-sm font-medium">AI Response</span>
          </div>
          <div className="flex-1 text-gray-500 text-sm italic">
            AI answer will appear here...
          </div>
        </div>
      </div>

      {/* Bottom Bar - Mic Status */}
      <div className="h-14 bg-gray-800/80 rounded-b-lg flex items-center justify-center gap-4 px-4">
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-700/50 rounded-full">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-gray-300 text-sm">Mic Ready</span>
        </div>
      </div>
    </div>
  );
}
