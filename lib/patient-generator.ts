import type { Patient } from '@/types/Patient';
import type { PatientType } from '@/types/PatientType';
import { MALE_PATIENT_TYPES, FEMALE_PATIENT_TYPES, REQUEST_TEMPLATES } from './constants';
import { MALE_FIRST_NAMES, FEMALE_FIRST_NAMES, SURNAMES } from './name-constants';

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generatePatientNameForGender(gender: 'male' | 'female'): string {
  const firstName = gender === 'male' 
  ? getRandomElement(MALE_FIRST_NAMES) 
  : getRandomElement(FEMALE_FIRST_NAMES);

  const surname = getRandomElement(SURNAMES);

  return `${firstName} ${surname}`;
}

function generatePatientTypeForGender(gender: 'male' | 'female'): PatientType {
  const types = gender === 'male' ? MALE_PATIENT_TYPES : FEMALE_PATIENT_TYPES;
  return getRandomElement(types);
}

export function generatePatient(): Patient {
    const request = getRandomElement(REQUEST_TEMPLATES);
    const name = generatePatientNameForGender(request.gender);
    const type = generatePatientTypeForGender(request.gender);

    return {
        id: crypto.randomUUID(),
        name,
        gender: request.gender,
        type,
        message: request.message,
        imageName: request.imageName,
        timestamp: Date.now(),
    };
}