import type { PatientOrigin } from './PatientOrigin';
import type { PatientType } from './PatientType';

export type Patient = {
  id: string;
  name: string;
  gender: 'male' | 'female';
  type: PatientType;
  message: string;
  imageName: string;
  timestamp: number;
  origin: PatientOrigin;
  hint: string;
  isEmergency: boolean;
};