import type { GameConfig } from "@/types/GameConfig";
import type { PhoneCallData } from "@/types/PhoneCallData";
import type { PatientRequest } from "@/types/PatientRequest";
import type { PatientType } from "@/types/PatientType";
import type { StaffInterruption } from "@/types/StaffInterruption";

export const GAME_CONFIG: GameConfig = {
  patientSpawnInterval: 3000,
  maxQueueLength: 10,
  pointsPerPatient: 100,
  penaltyPerWaitingPatient: 5,
};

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

export const REQUEST_TEMPLATES: readonly PatientRequest[] = [
  {
    message: 'Hei, jeg lurer på om jeg har fått frikort?',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'Kollegaen min jobber som elektriker og har fått 50mA strøm i seg. Han har brannskade på begge håndflatene sine!.',
    imageName: 'electrician-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg trenger ny kontroll-time om 3 uker, og jeg trenger krykker med ispigg. I tillegg så trenger jeg bekreftelse på legetimen.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har fått en stor pinne i låret',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg følger moren min og hun har vært inne i 30 minutter alt. Kan du sjekke hvor lang tid det tar, jeg må rekke neste møte. ',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'Det er tomt for kaffe og kjeks, kan du fylle på',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'Jeg har ventet i 30 minutter, er det store forsinkelser?',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har tatt røntgenbilde, får jeg komme inn til legen snart? Jeg har ventet i en time, og er urolig for at taxien som er bestilt kommer til å dra før vi er ferdige.',
    imageName: 'patient-elderly-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'Vi er fra politiet og vi har tatt med oss en beruset og utagerende mann som har kjørt bil og kollidert med et hus. Han har kuttskade og brudd i håndledd.',
    imageName: 'police-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har time her nå. Jeg er uvel og svimmel og ser slørete',
    imageName: 'patient-young-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'I don\'t have an appointment. I am from a cruise ship and I have my passport. I am from Nicaragua. I need an urgent care visit. I have abdominal cancer and now I have new stomach pain.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'nicaragua'
  },
  {
    message: 'Jeg har oppsatt time her i dag om et kvarter',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har oppsatt time her i dag, men jeg har glemt å fylle ut forhåndstilsendt skjema. Kan jeg få fylle ut dette mens jeg venter?',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg hadde time her for 15 minutter siden. Beklager at jeg er sen!',
    imageName: 'patient-teenager-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har fått time om to uker, og jeg lurer på om informasjonen i tilsendt brev er korrekt. Jeg har mange spørsmål.',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'I\'m a soldier from France, serving in the French Army, taking part in a NATO exercise in Norway. I shot myself in the hand with a blank round',
    imageName: 'wounded-soldier-male.png',
    gender: 'male',
    origin: 'france'
  },
  {
    message: 'Jeg ble operert for blindtarmbetennelse for 2 dager siden, det gikk uten problemer og jeg ble utskrevet for 1 dag siden. Jeg har fått økende magesmerter i dag.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway'
  },
  {
    message: 'Jeg har en time til planlagt bruddkontroll i hånda mi. Jeg er gravid.',
    imageName: 'patient-pregnant.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'Ich bin ein Tourist aus Deutschland und besuche Norwegen. Ich bin EU-Bürger. Ich brauche medizinische Hilfe.',
    imageName: 'tourist-young-male.png',
    gender: 'male',
    origin: 'germany'
  },
  {
    message: 'I\'m from Poland and I am working here in Norway. I have a D-number and I\'m covered by the Norwegian social security agreement',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'poland'
  },
  {
    message: 'Jeg har en planlagt time her straks. Jeg har sagt at det er OK å gå til en medisinerstudent',
    imageName: 'patient-teenager-female.png',
    gender: 'female',
    origin: 'norway'
  },
  {
    message: 'AUAUAU! Jeg ramlet ned fra en ca. 5 meter lang stige! Jeg har fått kuttskader i hodet, og har ryggsmerter.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway'
  }
];

export const PHONE_CALL_TEMPLATES: readonly PhoneCallData[] = [
  {
    callerName: 'Pasient - Trine Amundsen',
    message: 'Jeg har time i morgen tidlig, men den må flyttes fordi det er Luciafeiring i barnehagen. Kan jeg få en time senere på dagen.',
  },
  {
    callerName: 'Pasient - Kari Hansen',
    message: 'Jeg er så deprimert at jeg kan ikke komme til timen i dag.',
  },
  {
    callerName: 'Ambulanse',
    message: 'Vi kommer med en pasient om 5 minutter med bruddskade.',
  },
  {
    callerName: 'Pasient - Arne Arntsen',
    message: 'Jeg må få utsettelse på betaling av faktura.',
  },
  {
    callerName: 'Pasient - Kåre Hansen',
    message: 'Jeg har fått en flis i låret og må komme for å få behandling.',
  },
  {
    callerName: 'Apotek',
    message: 'Vi har et spørsmål om en resept fra dere. Kan dere sjekke dosering?',
  },
  {
    callerName: 'Radiologi',
    message: 'Røntgenbildene er klare for pasient Jensen. Kan dere hente dem?',
  },
];

export const STAFF_INTERRUPTION_TEMPLATES: readonly StaffInterruption[] = [
  {
    staffName: 'Dr. Olsen',
    role: 'doctor',
    message: 'Kan du hjelpe meg å finne pasienten i DIPS? Jeg finner ikke journalen.'
  },
  {
    staffName: 'Dr. Kristensen',
    role: 'doctor',
    message: 'Jeg må gå tidlig i dag på grunn av familieforpliktelser. Kan du ombooke mine to siste pasienter?'
  },
  {
    staffName: 'Sykepleier Berg',
    role: 'nurse',
    message: 'Kan du sette opp pasient Per Persen til ny time neste uke? Den må være før tolv slik at han når båten tilbake.'
  },
  {
    staffName: 'Dr. Hansen',
    role: 'doctor',
    message: 'Jeg trenger hjelp til å bestille time til MR for en pasient. Systemet har hengt seg.'
  },
  {
    staffName: 'Sykepleier Larsen',
    role: 'nurse',
    message: 'Kan du skrive ut en resept for pasient som venter? Legen er opptatt.'
  },
  {
    staffName: 'Avdelingsleder Nilsen',
    role: 'manager',
    message: 'Vi trenger en rapport over dagens tall til ledermøtet. Kan du hente det fra systemet?'
  },
  {
    staffName: 'Dr. Johansen',
    role: 'doctor',
    message: 'Har vi fått svar på blodprøvene for pasient Vik? De skulle kommet i går.'
  },
  {
    staffName: 'Sykepleier Svendsen',
    role: 'nurse',
    message: 'Pasienten i venterommet spør hvor lenge det tar. Han har ventet i 45 minutter.'
  },
  {
    staffName: 'Dr. Moen',
    role: 'doctor',
    message: 'Kan du finne telefonnummeret til pasient Olsen? Jeg må gi beskjed om prøvesvarene.'
  },
  {
    staffName: 'Sekretær Haugen',
    role: 'receptionist',
    message: 'Kan du ta over en stund? Jeg må ta en rask pause.',
  }
];

export const MIN_CALL_INTERVAL = 5000;
export const MAX_CALL_INTERVAL = 12000;
export const MIN_STAFF_INTERVAL = 5000;
export const MAX_STAFF_INTERVAL = 12000;