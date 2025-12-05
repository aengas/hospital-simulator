export type StaffRole = 'doctor' | 'nurse' | 'receptionist' | 'manager';

export type StaffInterruption = {
  staffName: string;
  role: StaffRole;
  message: string;
  hint: string;
};