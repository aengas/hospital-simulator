import type { Patient } from '@/types/Patient';
import type { PatientType } from '@/types/PatientType';
import { PATIENT_NAMES, PATIENT_TYPES, REQUEST_TEMPLATES } from './constants';
import { RequestType } from '@/types/RequestType';

function getRandomElement<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generatePatientName(): string {
  return getRandomElement(PATIENT_NAMES);
}

function generatePatientType(): PatientType {
  return getRandomElement(PATIENT_TYPES);
}

function generateRequestType(): RequestType {
    const types: RequestType[] = [
        'pay-copayment',
        'reschedule-appointment',
        'pay-full-foreign',
        'urgent-appointment',
        'cancel-appointment',
        'check-in',
        'get-prescription',
        'ask-question',
    ];
    return getRandomElement(types);
}

export function generatePatient(): Patient {
    const requestType = generateRequestType();

    return {
        id: crypto.randomUUID(),
        name: generatePatientName(),
        type: generatePatientType(),
        requestType,
        message: REQUEST_TEMPLATES[requestType],
        requiredAction: Math.random() > 0.7 ? 'input' : 'confirm',
        actionLabel: Math.random() > 0.7 ? 'Angi beløp' : undefined,
        timestamp: Date.now(),
    };
}