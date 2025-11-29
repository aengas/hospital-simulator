import type { GameConfig } from "@/types/GameConfig";
import type { PatientType } from "@/types/PatientType";
import type { RequestType } from "@/types/RequestType";

export const GAME_CONFIG: GameConfig = {
  patientSpawnInterval: 8000,
  maxQueueLength: 10,
  pointsPerPatient: 100,
  penaltyPerWaitingPatient: 5,
};

export const PATIENT_NAMES = [
  'Ola Nordmann',
  'Kari Hansen',
  'Per Jensen',
  'Anne Olsen',
  'Lars Eriksen',
  'Ingrid Johansen',
  'Erik Andersen',
  'Marit Nilsen',
  'Jon Pedersen',
  'Berit Larsen',
];

export const PATIENT_TYPES: PatientType[] = [
  'young-male',
  'young-female',
  'middle-aged-male',
  'middle-aged-female',
  'elderly-male',
  'elderly-female',
  'pregnant',
  'child-boy',
  'child-girl',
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