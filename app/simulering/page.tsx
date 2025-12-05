'use client';

import { useEffect, useState } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { usePatientQueue } from '@/hooks/usePatientQueue';
import { usePhoneCalls } from '@/hooks/usePhoneCalls';
import { useStaffInterruptions } from '@/hooks/useStaffInterruptions';
import { calculateScore } from '@/lib/score-calculator';
import { PatientAvatar } from '@/components/simulation/PatientAvatar';
import { PatientRequest } from '@/components/simulation/PatientRequest';
import { QueueDisplay } from '@/components/simulation/QueueDisplay';
import { ScoreBoard } from '@/components/simulation/ScoreBoard';
import { PhoneWidget } from '@/components/simulation/PhoneWidget';
import { StaffWidget } from '@/components/simulation/StaffWidget';

export default function SimuleringPage() {
    const [nicePressed, setNicePressed] = useState(false)
    const [slowBreathingPressed, setSlowBreathingPressed] = useState(false);

    const { 
        gameState,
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

    const {
      isRinging,
      isOnCall,
      currentCall,
      answerCall,
      hangUpCall
    } = usePhoneCalls(gameState.isPlaying);

    const {
      isApproaching,
      isTalking,
      currentInterruption,
      acknowledgeStaff,
      dismissStaff
    } = useStaffInterruptions(gameState.isPlaying);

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
          elapsed,
          nicePressed,
          slowBreathingPressed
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

    function handlePatientAction(): void {
       incrementPatientsHandled();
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

    function slowBreathingButtonToggle(): void {
        setSlowBreathingPressed(prevState => !prevState);
    }

    function niceButtonToggle(): void {
       setNicePressed(prevState => !prevState);
    }

    if(!gameState.isPlaying) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-green-200 p-8">
                <div className="text-center space-y-6">
                  <h1 className="text-4xl font-bold text-green-900">DIPS quest</h1>
                  <p className="text-lg text-green-800 max-w-md">
                      Håndter pasienter effektivt, hold køen kort, og få høyest mulig poengsum!
                  </p>

                  {gameState.patientsHandled > 0 && (
                    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
                      <p className="text-4xl font-bold text-green-700 mb-2">
                        {Math.round(gameState.score)} poeng
                      </p>
                      <p className="text-green-800">
                        Du håndterte {gameState.patientsHandled} pasienter
                      </p>
                    </div>
                  )}

                  <div className="bg-white rounded-lg shadow-md p-6 max-w-md">
                      <h2 className="text-xl font-semibold text-green-800 mb-3">Spilleregler</h2>
                      <ul className="text-left text-green-700 space-y-2">
                          <li>• Håndter pasienter så raskt som mulig</li>
                          <li>• Hold køen kort for å maksimere poengsummen</li>
                          <li>• Besvar telefonsamtaler når de ringer</li>
                          <li>• Håndter avbrytelser fra personale</li>
                          <li>• Multitask for å få høyest poengsum!</li>
                      </ul>
                  </div>

                  <button onClick={handleStartGame}
                          className="bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-8 rounded-lg text-xl transition-all shadow-xl hover:shadow-2xl border-2 border-green-900"
                          style={{
                            boxShadow: '0 10px 25px rgba(0, 50, 0, 0.4), 0 6px 12px rgba(0, 50, 0, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)'
                          }}>
                      {gameState.patientsHandled > 0 ? 'Spill igjen' : 'Start spillet'}
                  </button>
                </div>
            </div>
        );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-100 to-green-200 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-8">
            <div className="lg:col-span-2">
              <h1 className="text-3xl font-bold text-green-900">DIPS quest</h1>
            </div>
            
            <div className="flex justify-end">
              <button onClick={slowBreathingButtonToggle} 
                      className={`whitespace-nowrap ${slowBreathingPressed ? 'bg-green-600 hover:bg-green-700 border-green-800' : 'bg-yellow-600 hover:bg-yellow-700 border-yellow-800'} text-white text-xs font-bold py-3 px-4 mr-3 rounded-lg transition-all shadow-lg hover:shadow-xl border-2`}>
                        Senk skuldrene og pust rolig
              </button>

              <button onClick={niceButtonToggle} 
                      className={`whitespace-nowrap ${nicePressed ? 'bg-green-600 hover:bg-green-700 border-green-800' : 'bg-yellow-600 hover:bg-yellow-700 border-yellow-800'} text-white text-xs font-bold py-3 px-4 mr-3 rounded-lg transition-all shadow-lg hover:shadow-xl border-2`}>
                        Vær hyggelig
              </button>

              <button onClick={handleStopGame}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold text-xs py-2 px-6 rounded-lg transition-colors shadow-lg border-2 border-red-800">
                  Avslutt
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {queueState.currentPatient ? (
                <div className="bg-gradient-to-br from-white to-green-50 rounded-lg shadow-xl p-8 border-2 border-green-200">
                  <PatientAvatar patientType={queueState.currentPatient.type}
                                 name={queueState.currentPatient.name}
                                 imageName={queueState.currentPatient.imageName}
                                 size="large"
                                 isEmergency={queueState.currentPatient.isEmergency}/>
                  
                  <div className="mt-8 flex justify-center">
                    <PatientRequest patient={queueState.currentPatient}
                                    onAction={handlePatientAction} />
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-lg p-8 text-center text-green-700 border-2 border-green-200">
                  Venter på neste pasient...
                </div>
              )}

              <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-green-200">
                <h2 className="text-xl font-bold text-green-900 mb-4">
                  Ventende pasienter ({queueState.queueLength})
                </h2>
                <QueueDisplay patients={queueState.waitingPatients}/>
              </div>
            </div>

            <div className="space-y-4">
              <ScoreBoard gameState={gameState}
                          queueLength={queueState.queueLength} />
              
              <PhoneWidget
                isRinging={isRinging}
                isOnCall={isOnCall}
                callerName={currentCall?.callerName ?? null}
                message={currentCall?.message ?? null}
                hint={currentCall?.hint ?? null}
                onAnswer={answerCall}
                onHangUp={hangUpCall}
              />

              <StaffWidget
                isApproaching={isApproaching}
                isTalking={isTalking}
                interruption={currentInterruption}
                onAcknowledge={acknowledgeStaff}
                onDismiss={dismissStaff}
              />
            </div>
          </div>
        </div>
      </div>
    );
}