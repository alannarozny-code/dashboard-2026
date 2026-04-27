// ═══════════════════════════════════════════════════════════════════════
// DANE RAPORTU — wygenerowane automatycznie przez dump.py
// Wygenerowano: 2026-04-27 07:51:48
// Edytuj dump.py jeśli chcesz zmienić strukturę albo szablony akcji.
// ═══════════════════════════════════════════════════════════════════════

const META = {
  "uczen": "Uczeń",
  "klasa": "1F",
  "szkola": "",
  "dataAnalizy": "27.04.2026",
  "dataDzis": new Date("2026-04-27"),
  "dataKoniecRoku": new Date("2026-06-26"),
  "plusValue": 0.25,
  "minusValue": -0.25,
  "equalsValue": -0.5,
};

const SREDNIE = {
  "Chemia": {
    "1": 2.83,
    "2": 1.75
  },
  "Język angielski": {
    "1": 4.6,
    "2": 3.75
  },
  "Język polski": {
    "1": 3.1,
    "2": 1.81
  },
  "Matematyka": {
    "1": 1.54,
    "2": 1.55
  },
  "systemy operacyjne": {
    "1": 4.42,
    "2": 3.05
  },
  "Historia": {
    "1": 3.0,
    "2": 3.5
  },
  "Wychowanie fizyczne": {
    "1": 5.19,
    "2": 4.75
  },
  "Informatyka": {
    "1": 3.11,
    "2": 1.67
  },
  "Edukacja dla bezpieczeństwa": {
    "1": 4.33,
    "2": 4.0
  },
  "Biznes i zarządzanie": {
    "1": 3.75,
    "2": 4.0
  },
  "diagnostyka i naprawa urządzeń techniki komputerowej": {
    "1": 2.9,
    "2": 3.39
  },
  "Biologia": {
    "1": 2.93,
    "2": 2.34
  },
  "urządzenia techniki komputerowej": {
    "1": 4.06,
    "2": 4.78
  },
  "sieci komputerowe": {
    "1": 4.0,
    "2": 4.57
  },
  "Język niemiecki": {
    "1": 4.0,
    "2": 3.73
  },
  "administracja systemami operacyjnymi": {
    "1": 2.64,
    "2": 3.58
  },
  "zajęcia wojskowe": {
    "1": 5.33
  }
};

const OCENY_S1 = {
  "administracja systemami operacyjnymi": [
    {"data": "2025-11-03", "wpis": "4", "wartosc": 4.0, "waga": 10, "kategoria": "Sprawozdanie"},
    {"data": "2025-11-10", "wpis": "1", "wartosc": 1.0, "waga": 10, "kategoria": "Sprawozdanie"},
    {"data": "2025-11-17", "wpis": "4", "wartosc": 4.0, "waga": 2, "kategoria": "Sprawozdanie"}
  ],
  "Informatyka": [
    {"data": "2025-09-29", "wpis": "3+", "wartosc": 3.25, "waga": 1, "kategoria": "bez kategorii"},
    {"data": "2025-11-03", "wpis": "2", "wartosc": 2.0, "waga": 2, "kategoria": "Sprawdzian"},
    {"data": "2025-11-03", "wpis": "4", "wartosc": 4.0, "waga": 2, "kategoria": "Sprawdzian"},
    {"data": "2025-11-24", "wpis": "3+", "wartosc": 3.25, "waga": 2, "kategoria": "Sprawdzian"}
  ],
  "Język polski": [
    {"data": "2025-10-09", "wpis": "3", "wartosc": 3.0, "waga": 1, "kategoria": "Aktywność"},
    {"data": "2025-10-17", "wpis": "2+", "wartosc": 2.25, "waga": 1, "kategoria": "Sprawdzian"},
    {"data": "2025-10-31", "wpis": "6", "wartosc": 6.0, "waga": 1, "kategoria": "Aktywność"},
    {"data": "2025-11-06", "wpis": "3+", "wartosc": 3.25, "waga": 1, "kategoria": "Sprawdzian"},
    {"data": "2025-12-16", "wpis": "1", "wartosc": 1.0, "waga": 1, "kategoria": "Sprawdzian"}
  ],
  "Matematyka": [
    {"data": "2025-10-28", "wpis": "1", "wartosc": 1.0, "waga": 3, "kategoria": "Sprawdzian"},
    {"data": "2025-11-12", "wpis": "1", "wartosc": 1.0, "waga": 1, "kategoria": "Kartkówka"},
    {"data": "2025-11-18", "wpis": "2-", "wartosc": 1.75, "waga": 3, "kategoria": "Poprawa sprawdzianu"},
    {"data": "2025-11-25", "wpis": "3+", "wartosc": 3.25, "waga": 1, "kategoria": "Kartkówka"},
    {"data": "2025-12-04", "wpis": "1", "wartosc": 1.0, "waga": 3, "kategoria": "Sprawdzian"},
    {"data": "2025-12-16", "wpis": "2", "wartosc": 2.0, "waga": 3, "kategoria": "Poprawa sprawdzianu"}
  ],
  "diagnostyka i naprawa urządzeń techniki komputerowej": [
    {"data": "2025-10-23", "wpis": "3+", "wartosc": 3.25, "waga": 10, "kategoria": "Sprawozdanie"},
    {"data": "2025-10-30", "wpis": "6", "wartosc": 6.0, "waga": 10, "kategoria": "Aktywność"},
    {"data": "2025-11-18", "wpis": "2", "wartosc": 2.0, "waga": 10, "kategoria": "Sprawozdanie"},
    {"data": "2025-11-27", "wpis": "4+", "wartosc": 4.25, "waga": 10, "kategoria": "Aktywność"},
    {"data": "2025-12-04", "wpis": "1", "wartosc": 1.0, "waga": 20, "kategoria": "Sprawdzian"},
    {"data": "2025-12-04", "wpis": "3", "wartosc": 3.0, "waga": 20, "kategoria": "Sprawdzian"},
    {"data": "2025-12-04", "wpis": "3-", "wartosc": 2.75, "waga": 20, "kategoria": "Sprawdzian"}
  ],
  "Biologia": [
    {"data": "2025-09-17", "wpis": "3-", "wartosc": 2.75, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2025-10-01", "wpis": "4", "wartosc": 4.0, "waga": 7, "kategoria": "Kartkówka"},
    {"data": "2025-10-15", "wpis": "3", "wartosc": 3.0, "waga": 7, "kategoria": "Kartkówka"},
    {"data": "2025-10-25", "wpis": "2", "wartosc": 2.0, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2025-11-18", "wpis": "3-", "wartosc": 2.75, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2025-11-21", "wpis": "3+", "wartosc": 3.25, "waga": 7, "kategoria": "Kartkówka"}
  ],
  "Chemia": [
    {"data": "2025-09-19", "wpis": "4-", "wartosc": 3.75, "waga": 2, "kategoria": "Kartkówka"},
    {"data": "2025-10-13", "wpis": "5", "wartosc": 5.0, "waga": 2, "kategoria": "Kartkówka"},
    {"data": "2025-11-17", "wpis": "1", "wartosc": 1.0, "waga": 2, "kategoria": "Sprawdzian"},
    {"data": "2025-12-01", "wpis": "2", "wartosc": 2.0, "waga": 3, "kategoria": "Poprawa sprawdzianu"}
  ]
};

const OCENY_S2 = {
  "administracja systemami operacyjnymi": [
    {"data": "2026-02-22", "wpis": "4-", "wartosc": 3.75, "waga": 5, "kategoria": "Sprawozdanie"},
    {"data": "2026-02-22", "wpis": "4-", "wartosc": 3.75, "waga": 5, "kategoria": "Sprawozdanie"},
    {"data": "2026-02-22", "wpis": "3+", "wartosc": 3.25, "waga": 5, "kategoria": "Sprawozdanie"}
  ],
  "Informatyka": [
    {"data": "2026-01-19", "wpis": "2-", "wartosc": 1.75, "waga": 1, "kategoria": "Kartkówka"},
    {"data": "2026-02-23", "wpis": "1", "wartosc": 1.0, "waga": 1, "kategoria": "Odpowiedź ustna"},
    {"data": "2026-04-20", "wpis": "2+", "wartosc": 2.25, "waga": 1, "kategoria": "bez kategorii"}
  ],
  "Język polski": [
    {"data": "2026-02-15", "wpis": "2", "wartosc": 2.0, "waga": 1, "kategoria": "Sprawdzian"},
    {"data": "2026-02-15", "wpis": "1", "wartosc": 1.0, "waga": 1, "kategoria": "Odpowiedź ustna"},
    {"data": "2026-03-24", "wpis": "3+", "wartosc": 3.25, "waga": 1, "kategoria": "Kartkówka"},
    {"data": "2026-04-07", "wpis": "1", "wartosc": 1.0, "waga": 1, "kategoria": "Sprawdzian"}
  ],
  "Matematyka": [
    {"data": "2026-01-16", "wpis": "3", "wartosc": 3.0, "waga": 3, "kategoria": "Sprawdzian"},
    {"data": "2026-02-17", "wpis": "1", "wartosc": 1.0, "waga": 3, "kategoria": "Sprawdzian"},
    {"data": "2026-03-04", "wpis": "1", "wartosc": 1.0, "waga": 3, "kategoria": "Poprawa sprawdzianu"},
    {"data": "2026-03-24", "wpis": "2-", "wartosc": 1.75, "waga": 3, "kategoria": "Poprawa sprawdzianu"},
    {"data": "2026-04-14", "wpis": "1", "wartosc": 1.0, "waga": 3, "kategoria": "Sprawdzian"}
  ],
  "diagnostyka i naprawa urządzeń techniki komputerowej": [
    {"data": "2026-03-05", "wpis": "5", "wartosc": 5.0, "waga": 10, "kategoria": "Sprawdzian"},
    {"data": "2026-04-23", "wpis": "4+", "wartosc": 4.25, "waga": 2, "kategoria": "Poprawa sprawdzianu"},
    {"data": "2026-04-23", "wpis": "4", "wartosc": 4.0, "waga": 10, "kategoria": "Sprawdzian"},
    {"data": "2026-04-23", "wpis": "1", "wartosc": 1.0, "waga": 10, "kategoria": "Sprawozdanie"}
  ],
  "Biologia": [
    {"data": "2026-01-13", "wpis": "3", "wartosc": 3.0, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2026-01-27", "wpis": "1", "wartosc": 1.0, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2026-03-10", "wpis": "4", "wartosc": 4.0, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2026-03-31", "wpis": "1", "wartosc": 1.0, "waga": 8, "kategoria": "Sprawdzian"},
    {"data": "2026-04-14", "wpis": "3", "wartosc": 3.0, "waga": 8, "kategoria": "Poprawa sprawdzianu"},
    {"data": "2026-04-19", "wpis": "2", "wartosc": 2.0, "waga": 7, "kategoria": "Kartkówka"}
  ],
  "Chemia": [
    {"data": "2026-02-23", "wpis": "2+", "wartosc": 2.25, "waga": 3, "kategoria": "Sprawdzian"},
    {"data": "2026-04-20", "wpis": "1", "wartosc": 1.0, "waga": 2, "kategoria": "Kartkówka"}
  ]
};

const PRIORYTETY_S1 = [
  {"nr": 1, "przedmiot": "Matematyka", "stan": 1.54, "cel": 2.0, "szansa": 35, "akcja": "Próbowałeś poprawiać — bez efektu. Potrzebna inna strategia: dodatkowa pomoc, korepetycje.", "nauczyciel": "N1"},
  {"nr": 2, "przedmiot": "administracja systemami operacyjnymi", "stan": 2.64, "cel": 3.0, "szansa": 75, "akcja": "Trend negatywny. Rozmowa o kierunku poprawy.", "nauczyciel": "N2"},
  {"nr": 3, "przedmiot": "Chemia", "stan": 2.83, "cel": 3.0, "szansa": 80, "akcja": "Trend negatywny. Rozmowa o kierunku poprawy.", "nauczyciel": "N3"},
  {"nr": 4, "przedmiot": "diagnostyka i naprawa urządzeń techniki komputerowej", "stan": 2.9, "cel": 3.0, "szansa": 65, "akcja": "Trend negatywny. Rozmowa o kierunku poprawy.", "nauczyciel": "N4"},
  {"nr": 5, "przedmiot": "Biologia", "stan": 2.93, "cel": 3.0, "szansa": 65, "akcja": "Trend negatywny. Rozmowa o kierunku poprawy.", "nauczyciel": "N5"},
];

const PRIORYTETY_S2 = [
  {"nr": 1, "przedmiot": "Matematyka", "stan": 1.55, "cel": 2.0, "szansa": 35, "akcja": "Próbowałeś poprawiać — bez efektu. Potrzebna inna strategia: dodatkowa pomoc, korepetycje.", "nauczyciel": "N1"},
  {"nr": 2, "przedmiot": "Informatyka", "stan": 1.67, "cel": 2.0, "szansa": 35, "akcja": "Krytyczne. Rozmowa z nauczycielem o możliwości poprawy ostatnich ocen.", "nauczyciel": "N2"},
  {"nr": 3, "przedmiot": "Chemia", "stan": 1.75, "cel": 3.0, "szansa": 55, "akcja": "Trend spadkowy (-1.08). Pilna rozmowa z nauczycielem o przyczynach.", "nauczyciel": "N3"},
  {"nr": 4, "przedmiot": "Język polski", "stan": 1.81, "cel": 3.0, "szansa": 55, "akcja": "Trend spadkowy (-1.29). Pilna rozmowa z nauczycielem o przyczynach.", "nauczyciel": "N4"},
  {"nr": 5, "przedmiot": "Biologia", "stan": 2.34, "cel": 3.0, "szansa": 55, "akcja": "Trend spadkowy (-0.59). Pilna rozmowa z nauczycielem o przyczynach.", "nauczyciel": "N5"},
];

const NADCHODZACE = [
  {"data": "2026-04-27", "przedmiot": "Informatyka", "typ": "sprawdzian", "critical": true},
  {"data": "2026-04-27", "przedmiot": "Język niemiecki", "typ": "sprawdzian", "critical": false},
  {"data": "2026-04-30", "przedmiot": "Język angielski", "typ": "praca klasowa", "critical": false},
  {"data": "2026-05-11", "przedmiot": "Język angielski", "typ": "sprawdzian", "critical": false},
  {"data": "2026-05-13", "przedmiot": "Matematyka", "typ": "praca klasowa", "critical": true},
];

const FREKWENCJA = {"obecnosci": 907, "spoznienia": 92, "nieobecnosci": 12, "lacznieLekcji": 1012, "pctObecnosci": 89.6, "pctSpoznien": 9.1, "pctNieobecnosci": 1.2};

const SZACOWANE_WAGI_DO_KONCA = {"Matematyka": 10, "Informatyka": 2, "Chemia": 3, "Język polski": 3, "Biologia": 31, "administracja systemami operacyjnymi": 7, "diagnostyka i naprawa urządzeń techniki komputerowej": 30};
