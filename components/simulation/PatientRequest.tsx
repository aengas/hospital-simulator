import type { Patient } from "@/types/Patient";

type PatientRequestProps = {
  patient: Patient;
  onAction: () => void;
  onDismiss: () => void;
};

export function PatientRequest({
    patient,
    onAction,
    onDismiss
}: PatientRequestProps) {
    return (
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
            <div className="mb-4">
                <p className="text-lg text-gray-700">{patient.message}</p>
            </div>

            {patient.requiredAction === 'input' && patient.actionLabel && (
                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        {patient.actionLabel}
                    </label>
                    <input type="text"
                           className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                           placeholder="Skriv inn..."
                    />
                </div>
            )}

            <div className="flex gap-3">
                <button onClick={onAction}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    {patient.requiredAction === 'input' ? 'Bekreft' : 'Håndter'}
                </button>
                <button onClick={onDismiss}
                        className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors">
                    Neste
                </button>
            </div>
        </div>
    );
}