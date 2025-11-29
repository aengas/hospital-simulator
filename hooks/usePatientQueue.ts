import { generatePatient } from '@/lib/patient-generator';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { QueueState } from '@/types/QueueState';
import { GAME_CONFIG } from '@/lib/constants';

export function usePatientQueue(isPlaying: boolean) {
    const [queueState, setQueueState] = useState<QueueState>({
        currentPatient: null,
        waitingPatients: [],
        queueLength: 0
    });

    const spawnIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const addPatientToQueue = useCallback(() => {
        const newPatient = generatePatient();

        setQueueState(prev => {
            if (prev.currentPatient === null) {
                return {
                    ...prev,
                    currentPatient: newPatient,
                    queueLength: 0
                };
            }

            return {
                ...prev,
                waitingPatients: [...prev.waitingPatients, newPatient],
                queueLength: prev.waitingPatients.length + 1
            }
        })
    }, [])

    const removeCurrentPatient = useCallback(() => {
        setQueueState(prev => {
            const [nextPatient, ...remainingPatients] = prev.waitingPatients;

            return {
                currentPatient: nextPatient || null,
                waitingPatients: remainingPatients,
                queueLength: remainingPatients.length
            };
        })
    }, []);

    const clearQueue = useCallback(() => {
        setQueueState({
            currentPatient: null,
            waitingPatients: [],
            queueLength: 0
        })
    }, []);

    useEffect(() => {
        if (!isPlaying) {
            if (spawnIntervalRef.current) {
                clearInterval(spawnIntervalRef.current);
            }
            return;
        }

        addPatientToQueue();

        spawnIntervalRef.current = setInterval(() => {
            addPatientToQueue();
        }, GAME_CONFIG.patientSpawnInterval);

        return () => {
            if(spawnIntervalRef.current) {
                clearInterval(spawnIntervalRef.current);
            }
        }
    }, [isPlaying, addPatientToQueue]);

    return {
        queueState,
        removeCurrentPatient,
        clearQueue
    };
}