// ═══════════════════════════════════════════════════════════════════════
// DANE RAPORTU
// ═══════════════════════════════════════════════════════════════════════

const META = {
  uczen: "Uczeń",
  klasa: "1F",
  szkola: "",
  dataAnalizy: "23.04.2026",
  dataDzis: new Date("2026-04-23"),
  dataKoniecRoku: new Date("2026-06-26"),
  // Reguły plusów/minusów używane przez dziennik
  plusValue: 0.25,
  minusValue: -0.25,
  equalsValue: -0.5,
};

// Średnie per przedmiot, per semestr
const SREDNIE = {
  "Język polski": { 1: 3.10, 2: 1.81 },
  "Język angielski": { 1: 4.60, 2: 3.75 },
  "Język niemiecki": { 1: 4.00, 2: 3.73 },
  "Historia": { 1: 3.00, 2: 3.50 },
  "Biznes i zarządzanie": { 1: 3.75, 2: 4.00 },
  "Biologia": { 1: 2.93, 2: 2.34 },
  "Chemia": { 1: 2.83, 2: 1.75 },
  "Matematyka": { 1: 1.54, 2: 1.55 },
  "Informatyka": { 1: 3.11, 2: 1.67 },
  "Wychowanie fizyczne": { 1: 5.19, 2: 4.75 },
  "Edukacja dla bezpieczeństwa": { 1: 4.33, 2: 4.00 },
  "systemy operacyjne": { 1: 4.42, 2: 3.05 },
  "urządzenia techniki komputerowej": { 1: 4.06, 2: 4.78 },
  "sieci komputerowe": { 1: 4.00, 2: 4.57 },
  "diagnostyka i naprawa urządzeń techniki komputerowej": { 1: 2.90, 2: 3.00 },
  "administracja systemami operacyjnymi": { 1: 2.64, 2: 3.58 },
};

// Oceny cząstkowe sem II dla zagrożonych przedmiotów
const OCENY_S2 = {
  "Matematyka": [
    { data: "2026-01-16", wpis: "3", wartosc: 3.0, waga: 3, kategoria: "Sprawdzian" },
    { data: "2026-02-17", wpis: "1", wartosc: 1.0, waga: 3, kategoria: "Sprawdzian" },
    { data: "2026-03-04", wpis: "1", wartosc: 1.0, waga: 3, kategoria: "Poprawa sprawdzianu" },
    { data: "2026-03-24", wpis: "2-", wartosc: 1.75, waga: 3, kategoria: "Poprawa sprawdzianu" },
    { data: "2026-04-14", wpis: "1", wartosc: 1.0, waga: 3, kategoria: "Sprawdzian" },
  ],
  "Język polski": [
    { data: "2026-02-15", wpis: "1", wartosc: 1.0, waga: 1, kategoria: "Odpowiedź ustna" },
    { data: "2026-02-15", wpis: "2", wartosc: 2.0, waga: 1, kategoria: "Sprawdzian" },
    { data: "2026-03-24", wpis: "3+", wartosc: 3.25, waga: 1, kategoria: "Kartkówka" },
    { data: "2026-04-07", wpis: "1", wartosc: 1.0, waga: 1, kategoria: "Sprawdzian" },
  ],
  "Chemia": [
    { data: "2026-02-23", wpis: "2+", wartosc: 2.25, waga: 3, kategoria: "Sprawdzian" },
    { data: "2026-04-20", wpis: "1", wartosc: 1.0, waga: 2, kategoria: "Kartkówka" },
  ],
  "Biologia": [
    { data: "2026-01-13", wpis: "3", wartosc: 3.0, waga: 8, kategoria: "Sprawdzian" },
    { data: "2026-01-27", wpis: "1", wartosc: 1.0, waga: 8, kategoria: "Sprawdzian" },
    { data: "2026-03-10", wpis: "4", wartosc: 4.0, waga: 8, kategoria: "Sprawdzian" },
    { data: "2026-03-31", wpis: "1", wartosc: 1.0, waga: 8, kategoria: "Sprawdzian" },
    { data: "2026-04-14", wpis: "3", wartosc: 3.0, waga: 8, kategoria: "Poprawa sprawdzianu" },
    { data: "2026-04-19", wpis: "2", wartosc: 2.0, waga: 7, kategoria: "Kartkówka" },
  ],
  "Informatyka": [
    { data: "2026-01-19", wpis: "2-", wartosc: 1.75, waga: 1, kategoria: "Kartkówka" },
    { data: "2026-02-23", wpis: "1", wartosc: 1.0, waga: 1, kategoria: "Odpowiedź ustna" },
    { data: "2026-04-20", wpis: "2+", wartosc: 2.25, waga: 1, kategoria: "" },
  ],
};

const PRIORYTETY = [
  { nr: 1, przedmiot: "Matematyka", stan: 1.55, cel: 2.0, szansa: 30,
    akcja: "Praca klasowa odbyła się dziś. Niezależnie od wyniku — rozmowa z nauczycielem w piątek.",
    nauczyciel: "N1" },
  { nr: 2, przedmiot: "Informatyka", stan: 1.67, cel: 3.0, szansa: 70,
    akcja: "Sprawdzian 27.04 (poniedziałek) = 4 dni. Weekend przeznacz na przygotowanie.",
    nauczyciel: "N2" },
  { nr: 3, przedmiot: "Chemia", stan: 1.75, cel: 3.0, szansa: 65,
    akcja: "Poproś o zakres następnego sprawdzianu + poprawę kartkówki z 20.04.",
    nauczyciel: "N3" },
  { nr: 4, przedmiot: "Język polski", stan: 1.81, cel: 3.0, szansa: 75,
    akcja: "Trend pozytywny. Jedna 4 wystarczy. Rozmowa + referat na dodatkową ocenę.",
    nauczyciel: "N4" },
  { nr: 5, przedmiot: "Biologia", stan: 2.34, cel: 3.0, szansa: 50,
    akcja: "Seria dobrych ocen. Wagi po 7-8 = każdy test krytyczny.",
    nauczyciel: "N5" },
];

const NADCHODZACE = [
  { data: "2026-04-24", przedmiot: "Język angielski", typ: "zadanie domowe", critical: false },
  { data: "2026-04-27", przedmiot: "Informatyka", typ: "sprawdzian", critical: true },
  { data: "2026-04-27", przedmiot: "Język niemiecki", typ: "sprawdzian", critical: false },
  { data: "2026-04-30", przedmiot: "Język angielski", typ: "praca klasowa", critical: false },
  { data: "2026-05-11", przedmiot: "Język angielski", typ: "sprawdzian", critical: false },
];

const FREKWENCJA = {
  obecnosci: 862,
  spoznienia: 90,
  nieobecnosci: 11,
  lacznieLekcji: 964,
  pctObecnosci: 89.4,
  pctSpoznien: 9.3,
  pctNieobecnosci: 1.1,
};

// Ile wag ZOSTAŁO do końca sem II (estymacja)
// Bazuje na tym ile wag jest już wystawionych i ile semestru zostało
const SZACOWANE_WAGI_DO_KONCA = {
  "Matematyka": 10,
  "Język polski": 3,
  "Chemia": 3,
  "Biologia": 30,
  "Informatyka": 2,
};
