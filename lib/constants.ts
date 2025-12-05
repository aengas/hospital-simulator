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
    origin: 'norway',
    hint: 'Sjekk i pasientfinansiering om pasienten har fått frikort.'
  },
  {
    message: 'Kollegaen min jobber som elektriker og har fått 50mA strøm i seg. Han har brannskade på begge håndflatene sine!',
    imageName: 'electrician-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Trykk Stans-alarm. Gjør om poliklinikk til innleggelse hjerteovervåkning.'
  },
  {
    message: 'Jeg trenger ny kontroll-time om 3 uker, og jeg trenger krykker med ispigg. I tillegg så trenger jeg bekreftelse på legetimen.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Gi ny time om 3 uker i privat Timebok. Legg til depositum for krykker i Oppgjør-fanen (ikke lov å levere ut krykker). Print ut bekreftelse på legetime. Utfør økonomisk oppgjør.'
  },
  {
    message: 'Jeg har fått en stor pinne i låret',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Pasient ringte først, nå møter opp fysisk. Viser seg å være stor stokk tvers gjennom låret. Registrer som akutt.'
  },
  {
    message: 'Jeg følger moren min og hun har vært inne i 30 minutter alt. Kan du sjekke hvor lang tid det tar, jeg må rekke neste møte.',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Berolige pårørende. Vurder å forlate plassen for å sjekke status.'
  },
  {
    message: 'Det er tomt for kaffe og kjeks, kan du fylle på',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Forlate plassen og utføre oppgaven.'
  },
  {
    message: 'Jeg har ventet i 30 minutter, er det store forsinkelser?',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Søk opp pasient, sjekk timebok. Pasienten har møtt på feil ventesone. Registrer som møtt, ingen egenandel, sett på venteliste for ny time, send gul lapp til behandler.'
  },
  {
    message: 'Jeg har tatt røntgenbilde, får jeg komme inn til legen snart? Jeg har ventet i en time, og er urolig for at taxien som er bestilt kommer til å dra før vi er ferdige.',
    imageName: 'patient-elderly-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer, hjelp til ventesone. Få taxinummer og avtale. Prøv å ringe taxi for å informere om forsinkelse.'
  },
  {
    message: 'Vi er fra politiet og vi har tatt med oss en beruset og utagerende mann som har kjørt bil og kollidert med et hus. Han har kuttskade og brudd i håndledd.',
    imageName: 'police-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Ø-hjelpsregistrering. Finn passende rom for politi med pasient å vente til lege blir ledig. Pasienten skal sutureres, få gips og ta utvidet blodprøver.'
  },
  {
    message: 'Jeg har time her nå. Jeg er uvel og svimmel og ser slørete',
    imageName: 'patient-young-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og meld videre til aktuell behandler umiddelbart.'
  },
  {
    message: 'I don\'t have an appointment. I am from a cruise ship and I have my passport. I am from Nicaragua. I need an urgent care visit. I have abdominal cancer and now I have new stomach pain.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'nicaragua',
    hint: 'Vurder riktig fremmøtested, finn ø-hjelpstime. Ta kopi av pass, avklar betaler/forsikring og forklar situasjonen. Nicaragua har IKKE trygdeavtale med Norge.'
  },
  {
    message: 'Jeg har oppsatt time her i dag om et kvarter',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Vis ventesone.'
  },
  {
    message: 'Jeg har oppsatt time her i dag, men jeg har glemt å fylle ut forhåndstilsendt skjema. Kan jeg få fylle ut dette mens jeg venter?',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Vis ventesone. Identifiser tilsendt skjema, print ut og lever til pasient. Lete etter kulepenn.'
  },
  {
    message: 'Jeg hadde time her for 15 minutter siden. Beklager at jeg er sen!',
    imageName: 'patient-teenager-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Informer om at behandler har gått videre, men skal forsøke å få tak i. Vurder om de skal ha ikke-møtt gebyr.'
  },
  {
    message: 'Jeg har fått time om to uker, og jeg lurer på om informasjonen i tilsendt brev er korrekt. Jeg har mange spørsmål.',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Slå opp, identifiser tilsendt informasjon. Les årsak og informasjon. Sjekk om dette er i henhold til forventet standard. Hvis beskrivelse og informasjon stemmer - forklar pasienten.'
  },
  {
    message: 'I\'m a soldier from France, serving in the French Army, taking part in a NATO exercise in Norway. I shot myself in the hand with a blank round',
    imageName: 'wounded-soldier-male.png',
    gender: 'male',
    origin: 'france',
    hint: 'Registrer info i skjema for utenlandske pasienter: militær enhet, varighet i Norge. I Arena: registrer land og trygdenasjon Norge. Send dokumentasjon til økonomiavdelingen. Ta egenandel som vanlig.'
  },
  {
    message: 'Jeg ble operert for blindtarmbetennelse for 2 dager siden, det gikk uten problemer og jeg ble utskrevet for 1 dag siden. Jeg har fått økende magesmerter i dag.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Start ø-hjelp og knytt ø-hjelpen til riktig henvisning og gjenåpne dersom nødvendig.'
  },
  {
    message: 'Jeg har en time til planlagt bruddkontroll i hånda mi. Jeg er gravid.',
    imageName: 'patient-pregnant.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og registrer oppgjør. OBS: Hun skal betale egenandel selv om hun er gravid (graviditet dekker kun svangerskapsrelaterte konsultasjoner).'
  },
  {
    message: 'Ich bin ein Tourist aus Deutschland und besuche Norwegen. Ich bin EU-Bürger. Ich brauche medizinische Hilfe.',
    imageName: 'tourist-young-male.png',
    gender: 'male',
    origin: 'germany',
    hint: 'Registrer land og EHIC (europeisk helsetrygdkort). Ta egenandel som vanlig. Hvis behov for hjemtransport: fyll ut søknad, skann inn i DIPS og send til økonomiavdelingen.'
  },
  {
    message: 'I\'m from Poland and I am working here in Norway. I have a D-number and I\'m covered by the Norwegian social security agreement',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'poland',
    hint: 'Registrer info i skjema: arbeidsforhold, norsk arbeidsgiver, varighet i Norge. I Arena: registrer land og trygdenasjon Norge, utenlandsk boadresse. Send dokumentasjon til økonomiavdelingen. Ta egenandel.'
  },
  {
    message: 'Jeg har en planlagt time her straks. Jeg har sagt at det er OK å gå til en medisinerstudent',
    imageName: 'patient-teenager-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og registrer oppgjør. OBS: Her ligger det en liten felle - sjekk nøye hva som gjelder for egenandel ved behandling av medisinstudent.'
  },
  {
    message: 'AUAUAU! Jeg ramlet ned fra en ca. 5 meter lange stige! Jeg har fått kuttskader i hodet, og har ryggsmerter.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Trykk Traume-alarm! Registrert ø-hjelpspoliklinikk gjøres om til innleggelse.'
  }
];

export const PHONE_CALL_TEMPLATES: readonly PhoneCallData[] = [
  {
    callerName: 'Pasient - Trine Amundsen',
    message: 'Jeg har time i morgen tidlig, men den må flyttes fordi det er Luciafeiring i barnehagen. Kan jeg få en time senere på dagen.',
    hint: 'TODO',
  },
  {
    callerName: 'Pasient - Kari Hansen',
    message: 'Jeg er så deprimert at jeg kan ikke komme til timen i dag.',
    hint: 'TODO',
  },
  {
    callerName: 'Ambulanse',
    message: 'Vi kommer med en pasient om 5 minutter med bruddskade.',
    hint: 'TODO',
  },
  {
    callerName: 'Pasient - Arne Arntsen',
    message: 'Jeg må få utsettelse på betaling av faktura.',
    hint: 'TODO',
  },
  {
    callerName: 'Pasient - Kåre Hansen',
    message: 'Jeg har fått en flis i låret og må komme for å få behandling.',
    hint: 'TODO',
  },
  {
    callerName: 'Apotek',
    message: 'Vi har et spørsmål om en resept fra dere. Kan dere sjekke dosering?',
    hint: 'TODO',
  },
  {
    callerName: 'Radiologi',
    message: 'Røntgenbildene er klare for pasient Jensen. Kan dere hente dem?',
    hint: 'TODO',
  },
];

export const STAFF_INTERRUPTION_TEMPLATES: readonly StaffInterruption[] = [
  {
    staffName: 'Dr. Olsen',
    role: 'doctor',
    message: 'Kan du hjelpe meg å finne pasienten i DIPS? Jeg finner ikke journalen.',
    hint: 'TODO',
  },
  {
    staffName: 'Dr. Kristensen',
    role: 'doctor',
    message: 'Jeg må gå tidlig i dag på grunn av familieforpliktelser. Kan du ombooke mine to siste pasienter?',
    hint: 'TODO',
  },
  {
    staffName: 'Sykepleier Berg',
    role: 'nurse',
    message: 'Kan du sette opp pasient Per Persen til ny time neste uke? Den må være før tolv slik at han når båten tilbake.',
    hint: 'TODO',
  },
  {
    staffName: 'Dr. Hansen',
    role: 'doctor',
    message: 'Jeg trenger hjelp til å bestille time til MR for en pasient. Systemet har hengt seg.',
    hint: 'TODO',
  },
  {
    staffName: 'Sykepleier Larsen',
    role: 'nurse',
    message: 'Kan du skrive ut en resept for pasient som venter? Legen er opptatt.',
    hint: 'TODO',
  },
  {
    staffName: 'Avdelingsleder Nilsen',
    role: 'manager',
    message: 'Vi trenger en rapport over dagens tall til ledermøtet. Kan du hente det fra systemet?',
    hint: 'TODO',
  },
  {
    staffName: 'Dr. Johansen',
    role: 'doctor',
    message: 'Har vi fått svar på blodprøvene for pasient Vik? De skulle kommet i går.',
    hint: 'TODO',
  },
  {
    staffName: 'Sykepleier Svendsen',
    role: 'nurse',
    message: 'Pasienten i venterommet spør hvor lenge det tar. Han har ventet i 45 minutter.',
    hint: 'TODO',
  },
  {
    staffName: 'Dr. Moen',
    role: 'doctor',
    message: 'Kan du finne telefonnummeret til pasient Olsen? Jeg må gi beskjed om prøvesvarene.',
    hint: 'TODO',
  },
  {
    staffName: 'Sekretær Haugen',
    role: 'receptionist',
    message: 'Kan du ta over en stund? Jeg må ta en rask pause.',
    hint: 'TODO',
  }
];

export const MIN_CALL_INTERVAL = 5000;
export const MAX_CALL_INTERVAL = 12000;
export const MIN_STAFF_INTERVAL = 5000;
export const MAX_STAFF_INTERVAL = 12000;