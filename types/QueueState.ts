import type { Patient } from './Patient';

export type QueueState = {
  currentPatient: Patient | null;
  waitingPatients: Patient[];
  queueLength: number;
};