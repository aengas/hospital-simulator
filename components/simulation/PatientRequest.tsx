import type { Patient } from "@/types/Patient";
import { useState } from "react";

type PatientRequestProps = {
  patient: Patient;
  onAction: () => void;
};

export function PatientRequest({
    patient,
    onAction
}: PatientRequestProps) {
    const [showHint, setShowHint] = useState(false);

    return (
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md border-2 border-green-200">
            <div className="mb-4 relative">
                <div className="flex items-start gap-2">
                    <p className="text-lg text-green-900 flex-1">{patient.message}</p>
                    <div 
                        className="relative flex-shrink-0"
                        onMouseEnter={() => setShowHint(true)}
                        onMouseLeave={() => setShowHint(false)}
                    >
                        <div className="px-2 py-1 rounded bg-blue-300 text-white text-xs font-semibold cursor-help">
                            Hint
                        </div>
                        {showHint && (
                            <div className="absolute z-10 right-0 mt-2 w-64 bg-gray-800 text-white text-sm rounded-lg p-3 shadow-xl">
                                <div className="absolute -top-2 right-4 w-0 h-0 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-800"></div>
                                {patient.hint}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex gap-3">
                <button onClick={onAction}
                        className="flex-1 bg-green-700 hover:bg-green-800 text-white font-semibold py-3 px-6 rounded-lg transition-all hover:shadow-xl border-2 border-green-900">
                    Neste
                </button>
            </div>
        </div>
    );
}