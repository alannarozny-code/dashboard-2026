# Dashboard analityczny

Statyczna aplikacja do wizualizacji danych z rankingami, wykresami trendów i interaktywnymi prognozami. Mobile-first, dark theme.

## Funkcje

- Wykresy trendów (porównanie okresów)
- Ranking pozycji z progami
- Karty ze szczegółami — trzy zakładki (lista / wykres / prognoza)
- Filtrowanie po kategoriach
- Symulator "co-jeśli" dla wpływu kolejnych wartości na średnią ważoną
- Kalendarz nadchodzących zdarzeń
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
├── styles.css     — style (dark theme, mobile-first)
├── data.js        — dane (edytuj ten plik)
├── app.js         — renderowanie i interaktywność
├── DEPLOY.md      — instrukcja wdrożenia
└── .gitignore
```

## Lokalne uruchomienie

```bash
python3 -m http.server 8000
```

Otwórz `http://localhost:8000/`.

## Wdrożenie

Patrz `DEPLOY.md`.

## Zmiana hasła

Wygeneruj hash:

```bash
echo -n "nowe-haslo" | shasum -a 256
```

Podmień wartość `PASSWORD_HASH` w `index.html`.

## Aktualizacja danych

Edytuj `data.js`, `git commit && git push`. GitHub Pages odświeży się automatycznie.

## Bezpieczeństwo — co warto wiedzieć

Password-gate jest zabezpieczeniem **kosmetycznym** — ktoś z DevTools obejdzie je w minutę. Chroni tylko przed przypadkowym gościem, nie przed zdeterminowanym napastnikiem.

Jeśli dane są wrażliwe — rozważ Cloudflare Pages + Access (darmowe do 50 użytkowników, prawdziwa autoryzacja).
