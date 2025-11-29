import type { Patient } from '@/types/Patient';
import type { PatientType } from '@/types/PatientType';
import { MALE_PATIENT_TYPES, FEMALE_PATIENT_TYPES, REQUEST_TEMPLATES } from './constants';
import { MALE_FIRST_NAMES, FEMALE_FIRST_NAMES, SURNAMES } from './name-constants';
import { RequestType } from '@/types/RequestType';

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generatePatientNameAndGender(): { name: string; gender: 'male' | 'female' } {
  const gender: 'male' | 'female' = Math.random() > 0.5 ? 'male' : 'female';

   const firstName = gender === 'male' 
    ? getRandomElement(MALE_FIRST_NAMES) 
    : getRandomElement(FEMALE_FIRST_NAMES);

    const surname = getRandomElement(SURNAMES);

    return {
    name: `${firstName} ${surname}`,
    gender
  };
}

function generatePatientTypeForGender(gender: 'male' | 'female'): PatientType {
  const types = gender === 'male' ? MALE_PATIENT_TYPES : FEMALE_PATIENT_TYPES;
  return getRandomElement(types);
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
    const { name, gender } = generatePatientNameAndGender();
    const type = generatePatientTypeForGender(gender);

    return {
        id: crypto.randomUUID(),
        name,
        gender,
        type,
        requestType,
        message: REQUEST_TEMPLATES[requestType],
        requiredAction: Math.random() > 0.7 ? 'input' : 'confirm',
        actionLabel: Math.random() > 0.7 ? 'Angi beløp' : undefined,
        timestamp: Date.now(),
    };
}