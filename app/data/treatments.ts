import { business } from "./business";
// Priser i hele kroner. Timma-feltet er delen av bestillingslenken etter #.
export const treatments = [
  {
    title: "Massasje",
    summary:
      "Velg mellom klassisk massasje med fastere trykk og mykere velværemassasje. Caroline tilbyr også gravidmassasje og barnemassasje.",
    bookingLabel: "Klassisk, velvære, gravid og barn",
    timma: "klassisk-massasje",
    description: [
      {
        heading: "Trykk og tempo",
        text: "Caroline masserer med varme hender og et trygt, fast grep. Du skal kjenne at du får massasje, men du skal alltid klare å slappe av og puste godt under behandlingen. Hvis dere blir enige om å jobbe med spesifikke triggerpunkter, skal grensen være på «godt-vondt».",
      },
      {
        heading: "Når du bestiller",
        text: "I behandlingsmenyen velger du «klassisk massasje» når du gjør bestillingen din, så bestemmer dere sammen om du skal ha klassisk massasje eller velværemassasje når du kommer til timen. Kanskje trenger du litt av begge deler.",
      },
      {
        heading: "Tid til deg",
        text: "Massasjen er din time, din trygghet og ditt fristed. Har du noe på hjertet, lytter Caroline gjerne, og ønsker du ro og fred, gjennomføres massasjen kun med rolig musikk. Du er alltid velkommen som du er.",
      },
    ],
    prices: [
      {
        name: "Klassisk massasje / velværemassasje · 30 min",
        note: "Velg et fokusområde, for eksempel rygg og nakke eller legger og lår.",
        price: 660,
      },
      {
        name: "Klassisk massasje / velværemassasje · 60 min",
        note: "Massasje av hele kroppen eller bestemte fokusområder.",
        price: 1170,
      },
      {
        name: "Klassisk massasje / velværemassasje · 90 min",
        note: "Massasje av hele kroppen eller bestemte fokusområder.",
        price: 1670,
      },
      {
        name: "Klassisk massasje / velværemassasje · 120 min",
        note: "Massasje av hele kroppen eller bestemte fokusområder.",
        price: 2170,
      },
      {
        name: "Gravidmassasje · 75 min",
        note: "Tilpasses dine ønsker, med puter og justerbar benk. Caroline tilbyr behandlingen etter uke 14.",
        price: 1670,
      },
      {
        name: "Barnemassasje · 30 min",
        note: "Rolig helkroppsmassasje med mykere grep.",
        price: 600,
      },
    ],
  },
  {
    title: "Lymfedrenasje",
    summary:
      "Manuell behandling med rolige, lette grep. Velg ansikt, hele kroppen eller en kombinasjon.",
    bookingLabel: "Ansikt, hel kropp eller begge deler",
    timma: "lymfedrenasje",
    description: [
      {
        heading: "Klær og utstyr",
        text: "Manuell lymfedrenasje er uten olje, så her kan du ha på løse klær, og behandlingen gjøres uten maskiner.",
      },
      {
        heading: "Under behandlingen",
        text: "Under en lymfedrenasje opplever du gjerne total ro, da det er en «stille» behandling med rolig musikk i rommet og lette trykk mot kroppen. Det er ikke uvanlig å sovne under behandlingen.",
      },
      {
        heading: "Massasje eller lymfedrenasje?",
        text: "Lymfedrenasje er en mye lettere behandling enn massasje. Ønsker du at Caroline skal jobbe med muskulaturen, velger du massasje når du bestiller.",
      },
    ],
    prices: [
      {
        name: "Hel kropp og ansikt",
        note: "",
        price: 1700,
      },
      {
        name: "Hel kropp",
        note: "Ansikt er ikke inkludert.",
        price: 1200,
      },
      {
        name: "Ansikt",
        note: "Utføres uten olje.",
        price: 750,
      },
    ],
  },
  {
    title: "Vipper og bryn",
    summary:
      "Farging av vipper og bryn, og forming av bryn med voks eller pinsett. Velg enkeltbehandling eller en kombinasjon.",
    bookingLabel: "Farging og forming",
    timma: "vipper%2Fbryn",
    description: [
      {
        heading: "Velg selv",
        text: "Her kan du velge å kun farge vipper, kun farge bryn, kun korrigere bryn med napping og/eller voksing, eller å kombinere behandlingene.",
      },
      {
        heading: "Farging av vipper",
        text: "Har du sensitive øyne, kan du skrive det i notatfeltet når du booker timen din. Fargen fra Reflectosil/Hamilton blir liggende i cirka 10 minutter på vippene. Fortell gjerne hvordan du har det underveis.",
      },
      {
        heading: "Farging av bryn",
        text: "På bryn blir fargen liggende i alt mellom 2 og 15 minutter, avhengig av hvor mørke du ønsker dem. Merk at fargen ofte sitter litt igjen på huden i 1–2 dager, så hvis mulig anbefales det å farge bryn minst 2–5 dager før et planlagt event som bryllup, julebord, konfirmasjon eller lignende. Fargen på vipper og bryn holder seg fin i minst fire uker.",
      },
    ],
    prices: [
      {
        name: "Farging av vipper",
        note: "",
        price: 400,
      },
      {
        name: "Farging av vipper og bryn",
        note: "Forming av bryn er ikke inkludert.",
        price: 550,
      },
      {
        name: "Farge og forming av bryn",
        note: "",
        price: 450,
      },
      {
        name: "Farging av vipper og bryn, samt forming av bryn",
        note: "",
        price: 600,
      },
      {
        name: "Farging av bryn",
        note: "",
        price: 250,
      },
      {
        name: "Forming av bryn",
        note: "Med voks eller pinsett.",
        price: 400,
      },
    ],
  },
  {
    title: "Hårfjerning",
    summary:
      "Voksing av ansikt og kropp. Velg området du ønsker behandlet, eller kombiner legger og lår.",
    bookingLabel: "Voksing av ansikt og kropp",
    timma: "h%C3%A5rfjerning",
    description: [
      {
        heading: "Bryn, overleppe og armhuler",
        text: "Det brukes sensitiv og effektiv hardvoks fra Thalgo til voksing av bryn, overleppe og armhuler. Denne stivner selv og dras av uten vokspapir.",
      },
      {
        heading: "Legger og lår",
        text: "Til legger og lår brukes Thalgo sin rullevoks, som dras av med vokspapir. Denne er også for sensitiv hud.",
      },
      {
        heading: "Andre områder",
        text: "Det gis dessverre ikke intimvoks, bikini eller brasiliansk voksing her.",
      },
    ],
    prices: [
      {
        name: "Voksing av overleppe",
        note: "",
        price: 210,
      },
      {
        name: "Voksing av legger",
        note: "",
        price: 450,
      },
      {
        name: "Voksing av armhuler",
        note: "",
        price: 260,
      },
      {
        name: "Voksing av armer",
        note: "",
        price: 450,
      },
      {
        name: "Voks av bryst/rygg",
        note: "",
        price: 420,
      },
      {
        name: "Voksing av lår",
        note: "",
        price: 450,
      },
      {
        name: "Voksing av legger og lår",
        note: "",
        price: 790,
      },
    ],
  },
];
export type Treatment = (typeof treatments)[number];
export function bookingUrl(treatment: Treatment) {
  return business.booking + "#" + treatment.timma;
}
export function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}
