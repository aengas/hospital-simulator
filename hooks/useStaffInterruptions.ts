import { useCallback, useEffect, useRef, useState } from 'react';
import type { StaffInterruption } from '@/types/StaffInterruption';
import { MIN_STAFF_INTERVAL, MAX_STAFF_INTERVAL, STAFF_INTERRUPTION_TEMPLATES } from '@/lib/constants';

type StaffState = {
  isApproaching: boolean;
  isTalking: boolean;
  currentInterruption: StaffInterruption | null;
};

function getRandomStaffInterruption(): StaffInterruption {
  const randomIndex = Math.floor(Math.random() * STAFF_INTERRUPTION_TEMPLATES.length);
  return STAFF_INTERRUPTION_TEMPLATES[randomIndex];
}

function getRandomInterval(): number {
  return Math.random() * (MAX_STAFF_INTERVAL - MIN_STAFF_INTERVAL) + MIN_STAFF_INTERVAL;
}

export function useStaffInterruptions(isPlaying: boolean) {
  const [staffState, setStaffState] = useState<StaffState>({
    isApproaching: false,
    isTalking: false,
    currentInterruption: null,
  });
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scheduleNextInterruption = useCallback(() => {
    if (!isPlaying) {
      return;
    }

    const interval = getRandomInterval();
    
    timeoutRef.current = setTimeout(() => {
      const interruption = getRandomStaffInterruption();
      setStaffState({
        isApproaching: true,
        isTalking: false,
        currentInterruption: interruption,
      });
    }, interval);
  }, [isPlaying]);

  const acknowledgeStaff = useCallback(() => {
    setStaffState(prev => ({
      isApproaching: false,
      isTalking: true,
      currentInterruption: prev.currentInterruption,
    }));
  }, []);

  const dismissStaff = useCallback(() => {
    setStaffState({
      isApproaching: false,
      isTalking: false,
      currentInterruption: null,
    });
    scheduleNextInterruption();
  }, [scheduleNextInterruption]);

  const clearStaff = useCallback(() => {
    setStaffState({
      isApproaching: false,
      isTalking: false,
      currentInterruption: null,
    });
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      clearStaff();
      return;
    }

    scheduleNextInterruption();

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isPlaying, scheduleNextInterruption, clearStaff]);

  return {
    isApproaching: staffState.isApproaching,
    isTalking: staffState.isTalking,
    currentInterruption: staffState.currentInterruption,
    acknowledgeStaff,
    dismissStaff,
  };
}