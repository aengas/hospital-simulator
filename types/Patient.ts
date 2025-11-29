import type { PatientType } from './PatientType';
import type { RequestType } from './RequestType';

export type Patient = {
  id: string;
  name: string;
  gender: 'male' | 'female';
  type: PatientType;
  requestType: RequestType;
  message: string;
  requiredAction?: 'input' | 'select' | 'confirm';
  actionLabel?: string;
  timestamp: number;
};