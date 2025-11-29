import { useCallback, useState } from 'react';
import type { GameState} from '@/types/GameState';

const INITIAL_STATE: GameState = {
  score: 0,
  clicks: 0,
  timeElapsed: 0,
  patientsHandled: 0,
  isPlaying: false,
};

export function useGameState() {
    const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);

    const incrementClicks = useCallback((): void => {
        setGameState(prev => ({
        ...prev,
        clicks: prev.clicks + 1,
        }));
    }, []);

    const incrementPatientsHandled = useCallback((): void => {
        setGameState(prev => ({
        ...prev,
        patientsHandled: prev.patientsHandled + 1,
        }));
    }, []);

    const updateScore = useCallback((newScore: number): void => {
        setGameState(prev => ({
        ...prev,
        score: newScore,
        }));
    }, []);

    const updateTimeElapsed = useCallback((time: number) => {
        setGameState(prev => ({
            ...prev,
            timeElapsed: time,
        }));
    }, []);

    const startGame = useCallback(() => {
        setGameState({
            ...INITIAL_STATE,
            isPlaying: true
        });
    }, []);

    const stopGame = useCallback(() => {
        setGameState(prev => ({
            ...prev,
            isPlaying: false
        }))
    }, []);

    const resetGame = useCallback(() => {
        setGameState(INITIAL_STATE);
    }, []);

    return {
        gameState,
        incrementClicks,
        incrementPatientsHandled,
        updateScore,
        updateTimeElapsed,
        startGame,
        stopGame,
        resetGame
    };
}