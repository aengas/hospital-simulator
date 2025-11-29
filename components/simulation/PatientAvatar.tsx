import Image from 'next/image';
import type { PatientType } from '@/types/PatientType';

type PatientAvatarProps = {
  patientType: PatientType;
  name: string;
  size?: 'small' | 'medium' | 'large';
};

const SIZE_CLASSES = {
  small: 'w-16 h-16',
  medium: 'w-24 h-24',
  large: 'w-48 h-64',
};

export function PatientAvatar({ patientType, name, size = 'large' }: PatientAvatarProps) {
    const imagePath = `/characters/patients/patient-${patientType}.png`;

    return (
        <div className="flex flex-col items-center">
          <div className={`${SIZE_CLASSES[size]} relative`}>
            <Image src={imagePath}
                   alt={`Pasient: ${name}`}
                   fill
                   className="object-contain"
                   priority/>
          </div>
          {size === 'large' && (
            <p className="mt-4 text-xl font-semibold text-gray-800">{name}</p>
          )}
        </div>
    );
}