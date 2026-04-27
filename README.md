# Dashboard analityczny

Statyczna aplikacja do wizualizacji danych (oceny, frekwencja, prognozy końcoworoczne). Mobile-first, dark theme, pełna interaktywność po stronie klienta.

## Funkcje

- **Switcher trybów** — Sem I / Sem II / Rok (symulacja końcoworoczna)
- Wykres trendów (porównanie semestrów) z auto-generowanymi faktami
- Ranking średnich z progami kolorystycznymi
- Karty zagrożonych przedmiotów z 3 zakładkami (lista / wykres / prognoza)
- Filtrowanie ocen po kategoriach
- Suwaki prognozy końcoworocznej
- Symulator "co-jeśli" dla wpływu kolejnej oceny na średnią
- Kalendarz nadchodzących sprawdzianów
- Manifesto generowane dynamicznie z danych
- Password-gate (SHA-256, sessionStorage)

## Stack

- Vanilla JS, bez buildera
- Chart.js (z CDN)
- CSS custom properties
- HTML5

## Struktura

```
.
├── index.html     — struktura + password gate
├── styles.css     — style
├── data.js        — DANE (generowane automatycznie z dump.py)
├── app.js         — logika i interaktywność
├── DEPLOY.md      — instrukcja wdrożenia
└── README.md      — ten plik
```

## Aktualizacja danych — automatyczna

`data.js` generowany jest przez `dump.py` razem z plikiem Excel:

```bash
cd ../eduvulcan_dump/
python dump.py --no-login --output ../raport-v2/eduvulcan.xlsx --data-js ../raport-v2/data.js
```

Generuje:
- średnie wszystkich przedmiotów per semestr
- oceny cząstkowe dla 5 najgorszych w każdym semestrze
- listę nadchodzących sprawdzianów (z oznaczeniem krytycznych)
- statystyki frekwencji
- **automatycznie wyliczone priorytety i akcje** (algorytm w `dump.py`)
- szacowane wagi pozostałych ocen do końca roku

Po wygenerowaniu:

```bash
cd ../raport-v2/
git add data.js
git commit -m "update $(date +%Y-%m-%d)"
git push
```

GitHub Pages odświeża się w ~30-60 sekund.

## Algorytm priorytetów

Top 5 przedmiotów ze średnią poniżej 3.0 dla danego semestru. Wyklucza:
zachowanie, religię, edukację zdrowotną, zajęcia z wychowawcą, zajęcia wojskowe.

Akcje generowane są szablonowo na podstawie:
- czy są próby poprawy
- jaki jest trend między semestrami
- jak niska jest średnia

Logika w `dump.py` w funkcji `generate_akcja()`.

## Lokalne uruchomienie

```bash
python3 -m http.server 8000
```

Otwórz `http://localhost:8000/`.

## Zmiana hasła

Wygeneruj hash:

```bash
echo -n "nowe-haslo" | shasum -a 256
```

Podmień wartość `PASSWORD_HASH` w `index.html`.

## Bezpieczeństwo

Password-gate jest zabezpieczeniem **kosmetycznym** — ktoś z DevTools obejdzie je w minutę. Chroni tylko przed przypadkowym gościem.

Dane w `data.js` są **już anonimizowane** przez `dump.py`:
- imię ucznia → "Uczeń"
- szkoła → puste
- nauczyciele → "N1", "N2", ...
- oceny i daty pozostają (same w sobie nie identyfikują nikogo)

Jeśli chcesz prawdziwą autoryzację — Cloudflare Pages + Access (darmowe do 50 użytkowników).
