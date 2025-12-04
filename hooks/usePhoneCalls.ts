import { MIN_CALL_INTERVAL, MAX_CALL_INTERVAL, PHONE_CALL_TEMPLATES } from '@/lib/constants';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { PhoneCallData } from '@/types/PhoneCallData';

type PhoneState = {
  isRinging: boolean;
  isOnCall: boolean;
  currentCall: PhoneCallData | null;
};

function getRandomPhoneCall(): PhoneCallData {
  const randomIndex = Math.floor(Math.random() * PHONE_CALL_TEMPLATES.length);
  return PHONE_CALL_TEMPLATES[randomIndex];
}

function getRandomInterval(): number {
  return Math.random() * (MAX_CALL_INTERVAL - MIN_CALL_INTERVAL) + MIN_CALL_INTERVAL;
}

export function usePhoneCalls(isPlaying: boolean) {
  const [phoneState, setPhoneState] = useState<PhoneState>({
    isRinging: false,
    isOnCall: false,
    currentCall: null,
  });
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scheduleNextCall = useCallback(() => {
    if (!isPlaying) {
      return;
    }

    const interval = getRandomInterval();
    
    timeoutRef.current = setTimeout(() => {
      const call = getRandomPhoneCall();
      setPhoneState({
        isRinging: true,
        isOnCall: false,
        currentCall: call,
      });
    }, interval);
  }, [isPlaying]);

  const answerCall = useCallback(() => {
    setPhoneState(prev => ({
      isRinging: false,
      isOnCall: true,
      currentCall: prev.currentCall,
    }));
  }, []);

  const hangUpCall = useCallback(() => {
    setPhoneState({
      isRinging: false,
      isOnCall: false,
      currentCall: null,
    });
    scheduleNextCall();
  }, [scheduleNextCall]);

  const clearPhone = useCallback(() => {
    setPhoneState({
      isRinging: false,
      isOnCall: false,
      currentCall: null,
    });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      clearPhone();
      return;
    }

    scheduleNextCall();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isPlaying, scheduleNextCall, clearPhone]);

  return {
    isRinging: phoneState.isRinging,
    isOnCall: phoneState.isOnCall,
    currentCall: phoneState.currentCall,
    answerCall,
    hangUpCall,
  };
}