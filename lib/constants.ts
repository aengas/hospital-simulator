import type { GameConfig } from "@/types/GameConfig";
import type { PatientName } from "@/types/PatientName";
import type { PatientType } from "@/types/PatientType";
import type { RequestType } from "@/types/RequestType";

export const GAME_CONFIG: GameConfig = {
  patientSpawnInterval: 5000,
  maxQueueLength: 10,
  pointsPerPatient: 100,
  penaltyPerWaitingPatient: 5,
};

export const PATIENT_NAMES: PatientName[] = [
  { name: 'Ola Nordmann', gender: 'male' },
  { name: 'Kari Hansen', gender: 'female' },
  { name: 'Per Jensen', gender: 'male' },
  { name: 'Anne Olsen', gender: 'female' },
  { name: 'Lars Eriksen', gender: 'male' },
  { name: 'Ingrid Johansen', gender: 'female' },
  { name: 'Erik Andersen', gender: 'male' },
  { name: 'Marit Nilsen', gender: 'female' },
  { name: 'Jon Pedersen', gender: 'male' },
  { name: 'Berit Larsen', gender: 'female' },
];


export const MALE_PATIENT_TYPES: PatientType[] = [
  'young-male',
  'middle-aged-male',
  'elderly-male',
  'child-boy',
  'teenager-male'
];

export const FEMALE_PATIENT_TYPES: PatientType[] = [
  'young-female',
  'middle-aged-female',
  'elderly-female',
  'pregnant',
  'child-girl',
  'teenager-female'
];

export const REQUEST_TEMPLATES: Record<RequestType, string> = {
  'pay-copayment': 'Jeg må betale egenandel for timen min',
  'reschedule-appointment': 'Jeg må utsette timen min til neste uke',
  'pay-full-foreign': 'Jeg er fra Polen og må betale for hele konsultasjonen',
  'urgent-appointment': 'Pasienten må få time før kl 12 i morgen på grunn av båten',
  'cancel-appointment': 'Jeg må avbestille timen min',
  'check-in': 'Jeg skal sjekke inn til timen min',
  'get-prescription': 'Jeg trenger å hente ut resept',
  'ask-question': 'Jeg lurer på noe om undersøkelsen min',
};