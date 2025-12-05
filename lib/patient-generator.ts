import type { Patient } from '@/types/Patient';
import type { PatientOrigin } from '@/types/PatientOrigin';
import type { PatientType } from '@/types/PatientType';
import { MALE_PATIENT_TYPES, FEMALE_PATIENT_TYPES, REQUEST_TEMPLATES } from './constants';
import { 
  MALE_FIRST_NAMES, 
  FEMALE_FIRST_NAMES, 
  SURNAMES,
  POLISH_MALE_FIRST_NAMES,
  POLISH_FEMALE_FIRST_NAMES,
  POLISH_SURNAMES,
  GERMAN_MALE_FIRST_NAMES,
  GERMAN_FEMALE_FIRST_NAMES,
  GERMAN_SURNAMES,
  NICARAGUAN_MALE_FIRST_NAMES,
  NICARAGUAN_FEMALE_FIRST_NAMES,
  NICARAGUAN_SURNAMES,
  FRENCH_MALE_FIRST_NAMES,
  FRENCH_FEMALE_FIRST_NAMES,
  FRENCH_SURNAMES
} from './name-constants';

function getRandomElement<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function generatePatientNameForOrigin(gender: 'male' | 'female', origin: PatientOrigin): string {
  let firstName: string;
  let surname: string;

  switch (origin) {
    case 'poland':
      firstName = gender === 'male' 
        ? getRandomElement(POLISH_MALE_FIRST_NAMES)
        : getRandomElement(POLISH_FEMALE_FIRST_NAMES);
      surname = getRandomElement(POLISH_SURNAMES);
      break;
    
    case 'germany':
      firstName = gender === 'male'
        ? getRandomElement(GERMAN_MALE_FIRST_NAMES)
        : getRandomElement(GERMAN_FEMALE_FIRST_NAMES);
      surname = getRandomElement(GERMAN_SURNAMES);
      break;
    
    case 'nicaragua':
      firstName = gender === 'male'
        ? getRandomElement(NICARAGUAN_MALE_FIRST_NAMES)
        : getRandomElement(NICARAGUAN_FEMALE_FIRST_NAMES);
      surname = getRandomElement(NICARAGUAN_SURNAMES);
      break;
    
    case 'france':
      firstName = gender === 'male'
        ? getRandomElement(FRENCH_MALE_FIRST_NAMES)
        : getRandomElement(FRENCH_FEMALE_FIRST_NAMES);
      surname = getRandomElement(FRENCH_SURNAMES);
      break;
    
    case 'norway':
    default:
      firstName = gender === 'male' 
        ? getRandomElement(MALE_FIRST_NAMES) 
        : getRandomElement(FEMALE_FIRST_NAMES);
      surname = getRandomElement(SURNAMES);
      break;
  }

  return `${firstName} ${surname}`;
}

function generatePatientTypeForGender(gender: 'male' | 'female'): PatientType {
  const types = gender === 'male' ? MALE_PATIENT_TYPES : FEMALE_PATIENT_TYPES;
  return getRandomElement(types);
}

export function generatePatient(): Patient {
    const request = getRandomElement(REQUEST_TEMPLATES);
    const name = generatePatientNameForOrigin(request.gender, request.origin);
    const type = generatePatientTypeForGender(request.gender);

    return {
        id: crypto.randomUUID(),
        name,
        gender: request.gender,
        type,
        message: request.message,
        imageName: request.imageName,
        timestamp: Date.now(),
        origin: request.origin,
        hint: request.hint,
        isEmergency: request.isEmergency
    };
}