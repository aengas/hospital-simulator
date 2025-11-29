'use client';

import { calculateScore } from '@/lib/score-calculator';
import Link from 'next/link';
import { PatientAvatar } from '@/components/simulation/PatientAvatar';
import { PatientRequest } from '@/components/simulation/PatientRequest';
import { ScoreBoard } from '@/components/simulation/ScoreBoard';
import { QueueDisplay } from '@/components/simulation/QueueDisplay';
import { useGameState } from "@/hooks/useGameState";
import { useEffect } from 'react';
import { usePatientQueue } from "@/hooks/usePatientQueue";

export default function SimuleringPage() {
    const { 
        gameState,
        incrementClicks,
        incrementPatientsHandled,
        updateScore,
        updateTimeElapsed,
        startGame,
        stopGame,
        resetGame
    } = useGameState();

    const {
      queueState,
      removeCurrentPatient,
      clearQueue
    } = usePatientQueue(gameState.isPlaying);

    useEffect(() => {
      if (!gameState.isPlaying) {
        return;
      }

      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        updateTimeElapsed(elapsed);

        const newScore = calculateScore(
          gameState.patientsHandled,
          queueState.queueLength,
          elapsed
        );

        updateScore(newScore);
      }, 100);

      return () => clearInterval(interval);
    }, [
      gameState.isPlaying,
      gameState.patientsHandled,
      queueState.queueLength,
      updateScore,
      updateTimeElapsed
    ])

    function handlePatientAction() {
       incrementClicks();
       incrementPatientsHandled();
       removeCurrentPatient();
    }

    function handlePatientDismiss() {
       incrementClicks();
       removeCurrentPatient();
    }

    function handleStartGame(): void {
        resetGame();
        clearQueue();
        startGame();
    }

    function handleStopGame(): void {
        stopGame();
    }

    if(!gameState.isPlaying) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-8">
                <div className="text-center space-y-6">
                  <h1 className="text-4xl font-bold text-gray-800">Arena under press</h1>
                  <p className="text-lg text-gray-600 max-w-md">
                      Håndter pasienter effektivt, hold køen kort, og få høyest mulig poengsum!
                  </p>

                  {gameState.patientsHandled > 0 && (
                      <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
                        <p className="text-4xl font-bold text-blue-600 mb-2">
                          {Math.round(gameState.score)} poeng
                        </p>
                        <p className="text-gray-600">
                          Du håndterte {gameState.patientsHandled} pasienter med {gameState.clicks} klikk
                        </p>
                      </div>
                  )}

                  <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg text-xl transition-colors"
                          onClick={handleStartGame}>
                        {gameState.patientsHandled > 0 ? 'Spill igjen' : 'Start spillet'}
                  </button>

                  <Link href="/"
                        className="block text-blue-600 hover:text-blue-800 underline">
                    Tilbake til forsiden
                  </Link>
                </div>
            </div>
        );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Arena under press</h1>
            <button onClick={handleStopGame}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                Avslutt
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {queueState.currentPatient ? (
                <div className="bg-gradient-to-br from-white to-gray-50 rounded-lg shadow-xl p-8">
                  <PatientAvatar patientType={queueState.currentPatient.type}
                                 name={queueState.currentPatient.name}
                                 size="large"/>
                  
                  <div className="mt-8">
                    <PatientRequest patient={queueState.currentPatient}
                                    onAction={handlePatientAction}
                                    onDismiss={handlePatientDismiss} />
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
                  Venter på neste pasient...
                </div>
              )}

              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                  Ventende pasienter ({queueState.queueLength})
                </h2>
                <QueueDisplay patients={queueState.waitingPatients}/>
              </div>
            </div>

            <div>
              <ScoreBoard gameState={gameState}
                          queueLength={queueState.queueLength} />
            </div>
          </div>
        </div>
      </div>
    );
}