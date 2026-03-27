import { useState } from 'react';
import { io } from 'socket.io-client';
import HostDashboard from '../pages/HostDashboard';
import PlayerView from '../pages/PlayerView';

// This is the main plug-and-play component
// Usage: <CommuQuiz mode="host" serverUrl="http://localhost:5000" />
// Usage: <CommuQuiz mode="player" roomCode="QUIZ42" serverUrl="http://localhost:5000" />

export default function CommuQuiz({
  mode = null,            // 'host' or 'player' — if null, shows selection screen
  roomCode = '',          // pre-fill room code for players
  serverUrl = 'http://localhost:5000',
  theme = 'dark',        // future: support light/dark
}) {
  const [selectedMode, setSelectedMode] = useState(mode);

  // Selection screen if no mode given
  if (!selectedMode) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-6 relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gray-800 opacity-20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gray-700 opacity-20 rounded-full blur-3xl" />
        </div>

        <div className="text-center max-w-md w-full relative z-10 space-y-8">
          <div>
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-800 rounded-3xl mb-6 shadow-2xl">
              <span className="text-4xl">⚡</span>
            </div>
            <h1 className="text-6xl font-black text-white mb-4">
              CommuQuiz
            </h1>
            <p className="text-gray-300 text-xl">AI-powered real-time quiz engine</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => setSelectedMode('host')}
              className="px-10 py-5 rounded-3xl bg-white hover:bg-gray-200 text-black font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              🎮 I am a Host
            </button>
            <button
              onClick={() => setSelectedMode('player')}
              className="px-10 py-5 rounded-3xl bg-gray-800 hover:bg-gray-700 text-white font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl border border-gray-700"
            >
              🙋 I am a Player
            </button>
          </div>

          <p className="text-gray-400 text-sm">Join live quiz rooms in 3 seconds • Powered by AI</p>
        </div>
      </div>
    );
  }

  if (selectedMode === 'host') return <HostDashboard serverUrl={serverUrl} />;
  if (selectedMode === 'player') return <PlayerView serverUrl={serverUrl} defaultRoomCode={roomCode} />;
}
