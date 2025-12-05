import Image from 'next/image';
import type { PatientType } from '@/types/PatientType';

type PatientAvatarProps = {
  patientType: PatientType;
  name: string;
  imageName?: string;
  size?: 'small' | 'medium' | 'large';
  isEmergency?: boolean
};

type SizeConfig = {
  className: string;
  sizes: string;
};

const SIZE_CONFIGS: Record<string, SizeConfig> = {
  small: {
    className: 'w-16 h-16',
    sizes: '64px',
  },
  medium: {
    className: 'w-24 h-24',
    sizes: '96px',
  },
  large: {
    className: 'w-48 h-64',
    sizes: '(max-width: 768px) 192px, 256px',
  },
};

function buildImagePath(patientType: PatientType, customImageName?: string): string {
  if(customImageName) {
    return `/characters/patients/${customImageName}`;
  }
  return `/characters/patients/patient-${patientType}.png`;
}

function buildAltText(name: string): string {
  return `Pasient: ${name}`;
}

function shouldShowName(size: string): boolean {
  return size === 'large';
}

export function PatientAvatar({ 
  patientType, 
  name, 
  imageName,
  size = 'large',
  isEmergency = false
}: PatientAvatarProps) {
  const config = SIZE_CONFIGS[size];
  const imagePath = buildImagePath(patientType, imageName);
  const altText = buildAltText(name);
  const showName = shouldShowName(size);

  return (
    <div className="flex flex-col items-center">
      <div className={`${config.className} relative`}>
        <Image 
          src={imagePath}
          alt={altText}
          fill
          sizes={config.sizes}
          className="object-contain"
          priority
        />
        {isEmergency && (
          <div className="absolute -top-0 -left-0 bg-red-600 rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-lg"
               title="Ø-hjelp">
            <span className="text-white text-sm font-bold">✚</span>
          </div>
        )}
      </div>
      {showName && (
        <p className="mt-4 text-xl font-semibold text-green-900">
          {name}
        </p>
      )}
    </div>
  );
}