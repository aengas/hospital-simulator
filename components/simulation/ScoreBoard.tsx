import type { GameState } from "@/types/GameState";
import { getPerformanceRating } from "@/lib/score-calculator";

type ScoreBoardProps = {
  gameState: GameState;
  queueLength: number;
};

export function ScoreBoard({ gameState, queueLength }: ScoreBoardProps) {
    const rating = getPerformanceRating(gameState.score);

    return (
         <div className="bg-white rounded-lg shadow-lg p-6 border-2 border-green-200">
            <h2 className="text-2xl font-bold text-green-900 mb-4">Statistikk</h2>
            
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-green-700">Poeng</p>
                    <p className="text-3xl font-bold text-blue-600">{Math.round(gameState.score)}</p>
                </div>
                
                <div>
                    <p className="text-sm text-green-700">Pasienter håndtert</p>
                    <p className="text-3xl font-bold text-green-600">{gameState.patientsHandled}</p>
                </div>
                
                <div>
                    <p className="text-sm text-green-700">I kø</p>
                    <p className="text-2xl font-semibold text-orange-600">{queueLength}</p>
                </div>
                
                <div>
                    <p className="text-sm text-green-700">Vurdering</p>
                    <p className="text-2xl font-semibold text-indigo-600">{rating}</p>
                </div>
            </div>
        </div>
    );
}