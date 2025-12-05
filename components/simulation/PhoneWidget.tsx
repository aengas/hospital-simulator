'use client';

import { useEffect, useState } from 'react';

type PhoneWidgetProps = {
  isRinging: boolean;
  isOnCall: boolean;
  callerName: string | null;
  message: string | null;
  hint: string | null;
  onAnswer: () => void;
  onHangUp: () => void;
};

export function PhoneWidget({ 
  isRinging, 
  isOnCall, 
  callerName, 
  message,
  hint,
  onAnswer, 
  onHangUp 
}: PhoneWidgetProps) {
  const [showHint, setShowHint] = useState(false);
  const [ringingSeconds, setRingingSeconds] = useState(0);

  useEffect(() => {
    if(!isRinging) {
      setRingingSeconds(0);
      return;
    }

    const interval = setInterval(() => {
      setRingingSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRinging])

  if (isOnCall && callerName && message) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-green-600 relative">
        <div className="text-center mb-4">
          <div className="text-5xl mb-3">☎️</div>
          <h3 className="text-lg font-bold text-green-900 mb-2">På telefon</h3>
          <p className="text-sm font-semibold text-gray-700">{callerName}</p>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-3 mb-4 max-h-48 overflow-y-auto">
          <div className="flex items-start gap-2">
            <p className="text-sm text-gray-800 flex-1">{message}</p>
            {hint && (
              <div 
                className="flex-shrink-0"
                onMouseEnter={() => setShowHint(true)}
                onMouseLeave={() => setShowHint(false)}
              >
                <div className="px-2 py-1 rounded bg-blue-300 text-white text-xs font-semibold cursor-help">
                  Hint
                </div>
              </div>
            )}
          </div>
        </div>

        {showHint && hint && (
          <div className="absolute z-10 left-6 right-6 bg-gray-800 text-white text-sm rounded-lg p-3 shadow-xl mb-4">
            {hint}
          </div>
        )}

        <button
          onClick={onHangUp}
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl border-2 border-red-800"
        >
          Legg på
        </button>
      </div>
    );
  }

  if (isRinging && callerName) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-yellow-500 animate-ring-widget">
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-3">
            Telefonen har ringt i {ringingSeconds} {ringingSeconds === 1 ? 'sekund' : 'sekunder' }
          </p>

          <div className="text-6xl mb-3 animate-ring">
            ☎️
          </div>
          
          <h3 className="text-xl font-bold text-green-900 mb-2 animate-pulse">
            Noen ringer!!
          </h3>
  
          <button
            onClick={onAnswer}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl border-2 border-green-800 animate-bounce-slow"
          >
            Svar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-gray-300 opacity-60">
      <div className="text-center">
        <div className="text-5xl mb-3">☎️</div>
      </div>
    </div>
  );
}