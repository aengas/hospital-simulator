'use client';

import { useState } from 'react';
import type { StaffInterruption } from '@/types/StaffInterruption';

type StaffWidgetProps = {
  isApproaching: boolean;
  isTalking: boolean;
  interruption: StaffInterruption | null;
  onAcknowledge: () => void;
  onDismiss: () => void;
};

function getRoleDisplayName(role: string): string {
  const roleMap: Record<string, string> = {
    doctor: 'Lege',
    nurse: 'Sykepleier',
    receptionist: 'Sekretær',
    manager: 'Avdelingsleder',
  };
  return roleMap[role] || role;
}

function getRoleEmoji(role: string): string {
  const emojiMap: Record<string, string> = {
    doctor: '👩‍⚕️',
    nurse: '👩‍⚕️',
    receptionist: '💼',
    manager: '👔',
  };
  return emojiMap[role] || '👤';
}

export function StaffWidget({ 
  isApproaching, 
  isTalking, 
  interruption, 
  onAcknowledge, 
  onDismiss 
}: StaffWidgetProps) {
  const [showHint, setShowHint] = useState(false);

  if (isTalking && interruption) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-blue-600 relative">
        <div className="text-center mb-4">
          <div className="text-5xl mb-3">{getRoleEmoji(interruption.role)}</div>
          <h3 className="text-lg font-bold text-blue-900 mb-1">
            {interruption.staffName}
          </h3>
          <p className="text-sm font-semibold text-gray-600">
            {getRoleDisplayName(interruption.role)}
          </p>
        </div>
        
        <div className="bg-gray-100 rounded-lg p-3 mb-4 max-h-48 overflow-y-auto">
          <div className="flex items-start gap-2">
            <p className="text-sm text-gray-800 flex-1">{interruption.message}</p>
            <div 
              className="flex-shrink-0"
              onMouseEnter={() => setShowHint(true)}
              onMouseLeave={() => setShowHint(false)}
            >
              <div className="px-2 py-1 rounded bg-blue-300 text-white text-xs font-semibold cursor-help">
                Hint
              </div>
            </div>
          </div>
        </div>

        {showHint && (
          <div className="absolute z-10 top-full right-6 mt-2 w-64 bg-gray-800 text-white text-sm rounded-lg p-3 shadow-xl">
            <div className="absolute -top-2 right-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-800"></div>
            {interruption.hint}
          </div>
        )}

        <button
          onClick={onDismiss}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl border-2 border-blue-800"
        >
          OK, jeg fikser det
        </button>
      </div>
    );
  }

  if (isApproaching && interruption) {
    return (
      <div className="bg-white rounded-lg shadow-xl p-6 border-4 border-orange-500 animate-ring-widget">
        <div className="text-center">
          <div className="text-6xl mb-3 animate-bounce-slow">
            {getRoleEmoji(interruption.role)}
          </div>
          
          <h3 className="text-xl font-bold text-blue-900 mb-2 animate-pulse">
            {interruption.staffName} kommer!
          </h3>
           
          <button
            onClick={onAcknowledge}
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-xl border-2 border-orange-800 animate-bounce-slow"
          >
            Hør på
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-gray-300 opacity-60">
      <div className="text-center">
        <div className="text-5xl mb-3">👤</div>
      </div>
    </div>
  );
}