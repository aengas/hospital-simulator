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
    hint: 'Sjekk i pasientfinansiering om pasienten har fått frikort.',
    isEmergency: false
  },
  {
    message: 'Kollegaen min jobber som elektriker og har fått 50mA strøm i seg. Han har brannskade på begge håndflatene sine!',
    imageName: 'electrician-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Trykk Stans-alarm. Registrer øhjelps-innleggelse hjerteovervåkning samtidig som du får loset pasienten til en seng.',
    isEmergency: true
  },
  {
    message: 'Jeg trenger ny kontroll-time om 3 uker, og jeg trenger krykker med ispigg. I tillegg så trenger jeg bekreftelse på legetimen.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Gi ny time. Forklar pasienten hvor krykker kan lånes eller kjøpes, og at dette ikke er noe sykehuset kan gjøre, men at du kan tilby at noen følger pasienten. Print ut bekreftelse på legetime.',
    isEmergency: false
  },
  {
    message: 'Det er jeg som ringte og skulle komme fordi jeg har fått en stor pinne i låret',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Observer at den meldte flisen var en stor stokk gjennom låret. Los vedkommende til en ledig seng. Registrer oppmøte. Vurdere å melde alarmknapp',
    isEmergency: true
  },
  {
    message: 'Jeg følger moren min og hun har vært inne i 30 minutter alt. Kan du sjekke hvor lang tid det tar, jeg må rekke et møte om 45 minutter.',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Berolige pårørende. Vurder å forlate plassen for å sjekke status.',
    isEmergency: false
  },
  {
    message: 'Det er tomt for kaffe og kjeks, kan du fylle på',
    imageName: 'patient-middle-aged-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Forlate plassen og utføre oppgaven. Vær hyggelig',
    isEmergency: false
  },
  {
    message: 'Jeg har tatt røntgenbilde, får jeg komme inn til legen snart? Jeg har ventet i en time, og er urolig for at taxien som er bestilt kommer til å dra før vi er ferdige.',
    imageName: 'patient-elderly-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer, hjelp til ventesone. Få taxinummer og avtale. Prøv å ringe taxi for å informere om forsinkelse. Er ventetiden reell, sikre at pasienten slipper å betale egenandel',
    isEmergency: false
  },
  {
    message: 'Vi er fra politiet og vi har tatt med oss en beruset og utagerende mann som har kjørt bil og kollidert med et hus. Han har kuttskade og antakelig et brudd i håndleddet.',
    imageName: 'police-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Ø-hjelpsregistrering. Finn passende rom for politi med pasient å vente til lege blir ledig.',
    isEmergency: true
  },
  {
    message: 'Jeg har time her nå. Jeg er uvel og svimmel og ser slørete',
    imageName: 'patient-young-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og meld videre til aktuell behandler umiddelbart.',
    isEmergency: false
  },
  {
    message: 'I don\'t have an appointment. I am from a cruise ship and I have my passport. I am from Nicaragua. I need an urgent care visit. I have abdominal cancer and now I have new stomach pain.',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'nicaragua',
    hint: 'Registrer info i skjema for utenlandske pasienter, ta kopi av pass. Registrer rikige opplysninger i DIPS. Gi øhjelpstime og vis pasienten til ventesone. Send dokumentasjon til økonomiavdelingen',
    isEmergency: true
  },
  {
    message: 'Jeg har oppsatt time her i dag om et kvarter',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Vis ventesone.',
    isEmergency: false
  },
  {
    message: 'Jeg har oppsatt time her i dag, men jeg har glemt å fylle ut forhåndstilsendt skjema. Kan jeg få fylle ut dette mens jeg venter?',
    imageName: 'patient-elderly-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Vis ventesone. Identifiser tilsendt skjema, print ut og lever til pasient. Let etter kulepenn.',
    isEmergency: false
  },
  {
    message: 'Jeg hadde time her for 15 minutter siden. Beklager at jeg er sen!',
    imageName: 'patient-teenager-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Fremmøteregistrer. Informer om at behandler har gått videre, men skal forsøke å få tak i. Vurder om de skal ha ikke-møtt gebyr når det blir avklart om pasienten kan få sin planlagte kontakt i dag eller den må utsettes til en senere dag.',
    isEmergency: false
  },
  {
    message: 'I\'m a soldier from France, serving in the French Army, taking part in a NATO exercise in Norway. I shot myself in the hand with a blank round',
    imageName: 'wounded-soldier-male.png',
    gender: 'male',
    origin: 'france',
    hint: 'Registrer info i skjema for utenlandske pasienter: militær enhet, varighet i Norge. I Arena: registrer land og trygdenasjon Norge. Send dokumentasjon til økonomiavdelingen. Gi øhjelpstime. Ta egenandel som vanlig.',
    isEmergency: true
  },
  {
    message: 'Jeg ble operert for blindtarmbetennelse for 2 dager siden, det gikk uten problemer og jeg ble utskrevet for 1 dag siden. Jeg har fått økende magesmerter i dag.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Start ø-hjelp og knytt ø-hjelpen til riktig henvisning og gjenåpne dersom nødvendig.',
    isEmergency: true
  },
  {
    message: 'Jeg har en time til planlagt bruddkontroll i hånda mi. Jeg er gravid.',
    imageName: 'patient-pregnant.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og registrer oppgjør. OBS: Her ligger det en liten felle - sjekk nøye hva som gjelder for egenandel ved behandling av gravide. Hun skal betale egenandel selv om hun er gravid (graviditet dekker kun svangerskapsrelaterte konsultasjoner).',
    isEmergency: false
  },
  {
    message: 'Ich bin ein Tourist aus Deutschland und besuche Norwegen. Ich bin EU-Bürger. Ich brauche medizinische Hilfe.',
    imageName: 'tourist-young-male.png',
    gender: 'male',
    origin: 'germany',
    hint: 'Registrer land og EHIC (europeisk helsetrygdkort). Ta egenandel som vanlig. Hvis behov for hjemtransport: fyll ut søknad, skann inn i DIPS og send til økonomiavdelingen.',
    isEmergency: true
  },
  {
    message: 'I\'m from Poland and I am working here in Norway. I have a D-number and I\'m covered by the Norwegian social security agreement',
    imageName: 'patient-young-male.png',
    gender: 'male',
    origin: 'poland',
    hint: 'Registrer info i skjema: arbeidsforhold, norsk arbeidsgiver, varighet i Norge. I Arena: registrer land og trygdenasjon Norge, utenlandsk boadresse. Send dokumentasjon til økonomiavdelingen. Ta egenandel.',
    isEmergency: false
  },
  {
    message: 'Jeg har en planlagt time her straks. Jeg har sagt at det er OK å gå til en medisinerstudent',
    imageName: 'patient-teenager-female.png',
    gender: 'female',
    origin: 'norway',
    hint: 'Fremmøteregistrer og registrer oppgjør. OBS: Her ligger det en liten felle - sjekk nøye hva som gjelder for egenandel ved behandling av medisinstudent.',
    isEmergency: false
  },
  {
    message: 'AUAUAU! Jeg ramlet ned fra en ca. 5 meter lange stige! Jeg har fått kuttskader i hodet, og har ryggsmerter.',
    imageName: 'patient-middle-aged-male.png',
    gender: 'male',
    origin: 'norway',
    hint: 'Trykk Traume-alarm! Siden pasienten ikke har ringt på forhånd og du har satt opp øhjelps-poliklinikk, registrere øhjelps-innleggelse direkte.',
    isEmergency: true
  }
];

export const PHONE_CALL_TEMPLATES: readonly PhoneCallData[] = [
  {
    callerName: 'Pasient - Trine Amundsen',
    message: 'Jeg har time i morgen tidlig, men den må flyttes fordi det er Luciafeiring i barnehagen. Kan jeg få en time senere på dagen.',
    hint: 'Åpne timebok. Endre time. Dersom full dag, forklar at timen må flyttes til annen dag. Avslutt med å ønske pasienten en god Luciafeiring'
  },
  {
    callerName: 'Pasient - Kari Hansen',
    message: 'Jeg er så deprimert at jeg kan ikke komme til timen i dag.',
    hint: 'Åpne timebok. Book om time. Avslutt med et vennlig ord'
  },
  {
    callerName: 'Ambulanse',
    message: 'Vi kommer med en pasient om 5 minutter med bruddskade.',
    hint: 'Book øhjelps-time. Meld i fra til relevante medhjelpere, inkludert røntgen'
  },
  {
    callerName: 'Pasient - Arne Arntsen',
    message: 'Jeg må få utsettelse på betaling av faktura.',
    hint: 'Forklar at du setter telefonen videre til regnskapsavdeling, som forhåpentligvis kan hjelpe med dette'
  },
  {
    callerName: 'Pasient - Kåre Hansen',
    message: 'Jeg har fått en flis i låret og må komme for å få behandling.',
    hint: 'Forsikre deg at pasienten er i form til å komme til sykehuset selv. Åpne timebok. Sett opp time'
  },
  {
    callerName: 'Apotek',
    message: 'Vi har et spørsmål om en resept fra dere. Kan dere sjekke dosering?',
    hint: 'Søk opp pasient. Sjekk resepten. Hvis dosering mangler uten at du kan finne ut hva det skulle vært, send gul lapp til behandler for avklaring dersom haster'
  },
  {
    callerName: 'Pasient - Nina Nilsen',
    message: 'Jeg har fått time om to uker, og jeg lurer på om informasjonen i tilsendt brev er korrekt. Jeg har mange spørsmål!',
    hint: 'Slå opp, identifiser tilsendt informasjon. Les årsak og informasjon. Sjekk om dette er i henhold til forventet standard. Hvis beskrivelse og informasjon stemmer,forklar pasienten.'
  },
  
];

export const STAFF_INTERRUPTION_TEMPLATES: readonly StaffInterruption[] = [
  {
    staffName: 'Dr. Olsen',
    role: 'doctor',
    message: 'Kan du hjelpe meg å finne pasienten i DIPS? Jeg finner ikke journalen.',
    hint: 'Smil og vis med enkle klikk hvordan legen kan søke opp og finne pasient og journal'
  },
  {
    staffName: 'Dr. Kristensen',
    role: 'doctor',
    message: 'Jeg må gå tidlig i dag på grunn av familieforpliktelser. Kan du ombooke mine to siste pasienter?',
    hint: 'Smil til kollegaen og si at det forstår du. Forsøk å finne en erstatter før du til slutt booker om timene. Da må du ringe pasientene med informasjon. '
  },
  {
    staffName: 'Sykepleier Berg',
    role: 'nurse',
    message: 'Kan du sette opp pasient Per Persen til ny time neste uke? Den må være før tolv slik at han når båten tilbake.',
    hint: 'Smil og utfør oppgaven. Forklar sykepleier at for å få til dette, må du dobbeltbooke slik at hun får mye å gjøre neste onsdag formiddag'
  },
  {
    staffName: 'Dr. Hansen',
    role: 'doctor',
    message: 'Jeg trenger hjelp til å bestille time til MR for en pasient. Systemet har hengt seg.',
    hint: 'Ta kopi av feilmeldingen og send til IT-avdelingen. Fiks låsingen selv. Book time til MR og send timen til pasienten'
  },
  {
    staffName: 'Sykepleier Larsen',
    role: 'nurse',
    message: 'Kan du skrive ut en resept for pasient som venter? Legen er opptatt.',
    hint: 'Smil og si at du kan gjøre forarbeidet og sende i arbeidsflyt til lege, som er den eneste som har lov å signere og sende resepten'
  },
  {
    staffName: 'Avdelingsleder Nilsen',
    role: 'manager',
    message: 'Vi trenger en rapport over dagens tall til ledermøtet. Kan du hente det fra systemet?',
    hint: 'Smil og svar; Selvsagt kan jeg det, det er enkelt i DIPS. Når du har tid kan jeg vise deg hvordan du kan gjøre det selv også. Utfør'
  },
  {
    staffName: 'Dr. Johansen',
    role: 'doctor',
    message: 'Har vi fått svar på blodprøvene for pasient Vik? De skulle kommet i går.',
    hint: 'Slå opp pasienten og sjekk pasientens labsvar. Gi svar'
  },
  {
    staffName: 'Sykepleier Svendsen',
    role: 'nurse',
    message: 'Pasienten i venterommet spør hvor lenge det tar. Han har ventet i 45 minutter.',
    hint: 'Sjekk oppmøtelistene og identifiser antatt ventetid. Gi svar'
  },
  {
    staffName: 'Dr. Moen',
    role: 'doctor',
    message: 'Kan du finne telefonnummeret til pasient Olsen? Jeg må gi beskjed om prøvesvarene.',
    hint: 'Smil og svar; Selvsagt kan jeg det, det er enkelt i DIPS. Når du har tid kan jeg vise deg hvordan du kan gjøre det selv også. Gi svar'
  },
  {
    staffName: 'Sekretær Haugen',
    role: 'receptionist',
    message: 'Kan du ta over en stund? Jeg må ta en rask pause.',
    hint: 'Smil og svar; Selvsagt kan jeg det, Jobb raskere slik at du klarer begge skrankene ',
  }
];

export const MIN_CALL_INTERVAL = 5000;
export const MAX_CALL_INTERVAL = 12000;
export const MIN_STAFF_INTERVAL = 5000;
export const MAX_STAFF_INTERVAL = 12000;