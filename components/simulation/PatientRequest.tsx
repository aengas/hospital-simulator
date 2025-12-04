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
        <div className="bg-white rounded-lg shadow-lg p-6 max-w-md border-2 border-green-200">
            <div className="mb-4">
                <p className="text-lg text-green-900">{patient.message}</p>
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