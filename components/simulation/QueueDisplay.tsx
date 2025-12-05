import type { Patient } from '@/types/Patient';
import { PatientAvatar } from './PatientAvatar';

type QueueDisplayProps = {
    patients: Patient[];
};

export function QueueDisplay({ patients }: QueueDisplayProps) {
    if (patients.length === 0) {
        return (
            <div className="text-center text-gray-500 py-8">
                Ingen pasienter i kø
            </div>
        );
    }

    return (
        <div className="flex gap-4 overflow-x-auto pb-4">
            {patients.map((patient, index) => (
                <div key={patient.id}
                     className="flex-shrink-0 relative"
                     title={patient.name}>
                    <PatientAvatar patientType={patient.type}
                                   name={patient.name}
                                   imageName={patient.imageName}
                                   size="small"
                                   isEmergency={patient.isEmergency} />
                    <div className="absolute mt-2 -top-2 -right-1 bg-orange-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-sm">
                        {index + 1}
                    </div>
                </div>
            ))}
        </div>
    );
}