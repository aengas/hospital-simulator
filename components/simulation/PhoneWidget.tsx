'use client';

type PhoneWidgetProps = {
  isRinging: boolean;
  isOnCall: boolean;
  callerName: string | null;
  message: string | null;
  onAnswer: () => void;
  onHangUp: () => void;
};

export function PhoneWidget({ 
  isRinging, 
  isOnCall, 
  callerName, 
  message, 
  onAnswer, 
  onHangUp 
}: PhoneWidgetProps) {
  if (isOnCall && callerName && message) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-green-600">
        <div className="text-center mb-4">
          <div className="text-5xl mb-3">☎️</div>
          <h3 className="text-lg font-bold text-green-900 mb-2">På telefon</h3>
          <p className="text-sm font-semibold text-gray-700">{callerName}</p>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-3 mb-4 max-h-48 overflow-y-auto">
          <p className="text-sm text-gray-800">{message}</p>
        </div>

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
        <p className="text-sm text-gray-500">Det er ingen som ringer</p>
      </div>
    </div>
  );
}