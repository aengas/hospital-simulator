import type { GameConfig } from "@/types/GameConfig";
import type { PatientType } from "@/types/PatientType";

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

export const REQUEST_TEMPLATES: readonly string[] = [
  'Hei, jeg lurer på om jeg har fått frikort?',
  'Jeg er så deprimert at jeg kan ikke komme til timen i dag',
  'Kollegaen min jobber som elektriker og har fått 50mA strøm i seg. Han har brannskade på begge håndflatene sine!.',
  'Jeg trenger ny kontroll-time om 3 uker, og jeg trenger krykker med ispigg. I tillegg så trenger jeg bekreftelse på legetimen.',
  'Jeg har fått en flis i låret',
  'Jeg følger moren min og hun har vært inne i 30 minutter alt. Kan du sjekke hvor lang tid det tar, jeg må rekke neste møte. ',
  'Det er tomt for kaffe og kjeks, kan du fylle på',
  'Jeg har ventet i 30 minutter, er det store forsinkelser?',
  'Jeg har tatt røntgenbilde, får jeg komme inn til legen snart? Jeg har ventet i en time, og er urolig for at taxien som er bestilt kommer til å dra før vi er ferdige.',
  'Vi er fra politiet og vi har tatt med oss en beruset og utagerende mann som har kjørt bil og kollidert med et hus. Han har kuttskade og brudd i håndledd.',
  'Jeg har time her nå. Jeg er uvel og svimmel og ser slørete',
  'I don\'t have an appointment. I am from a cruise ship and I have my passport. I am from Nicaragua. I need an urgent care visit. I have abdominal cancer and now I have new stomach pain.',
  'Jeg har time i morgen tidlig, men den må flyttes fordi det er Luciafeiring i barnehagen. Kan jeg få en time senere på dagen.',
  'Jeg har oppsatt time her i dag om et kvarter',
  'Jeg har oppsatt time her i dag, men jeg har glemt å fylle ut forhåndstilsendt skjema. Kan jeg få fylle ut dette mens jeg venter?',
  'Jeg hadde time her for 15 minutter siden. Beklager at jeg er sen!',
  'Jeg har fått time om to uker, og jeg lurer på om informasjonen i tilsendt brev er korrekt. Jeg har mange spørsmål.',
  'I\'m a soldier from France, serving in the French Army, taking part in a NATO exercise in Norway. I have a D-number. I shot myself in the hand with a blank round',
  'Kan du hjelpe meg å finne en pasient i DIPS?',
  'Jeg ble operert for blindtarmbetennelse for 2 dager siden, det gikk uten problemer og jeg ble utskrevet for 1 dag siden. Jeg har fått økende magesmerter i dag.',
  'Jeg har en time til planlagt bruddkontroll i hånda mi. Jeg er gravid.',
  'Ich bin ein Tourist aus Deutschland und besuche Norwegen. Ich bin EU-Bürger. Ich brauche medizinische Hilfe.',
  'I\'m from Poland and I am working here in Norway. I have a D-number and I\'m covered by the Norwegian social security agreement',
  'Jeg har en planlagt time her straks. Jeg har sagt at det er OK å gå til en medisinerstudent',
  'AUAUAU! Jeg ramlet ned fra en ca. 5 meter lang stige! Jeg har fått kuttskader i hodet, og har ryggsmerter.'
];