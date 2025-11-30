import type { Patient } from "@/types/Patient";

type PatientRequestProps = {
  patient: Patient;
  onAction: () => void;
};

export function PatientRequest({
    patient,
    onAction
}: PatientRequestProps) {
    return (
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md">
            <div className="mb-4">
                <p className="text-lg text-gray-700">{patient.message}</p>
            </div>

            <div className="flex gap-3">
                <button onClick={onAction}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    Neste
                </button>
            </div>
        </div>
    );
}