import type { PatientOrigin } from "./PatientOrigin";

export type PatientRequest = {
  message: string;
  imageName: string;
  gender: 'male' | 'female';
  origin: PatientOrigin;
  hint: string;
  isEmergency: boolean;
};