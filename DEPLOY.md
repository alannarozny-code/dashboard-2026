# Deploy — GitHub Pages

Checklist 15-minutowy od zera do działającego URL.

## Wymagania

- [ ] Konto GitHub
- [ ] Zainstalowany `git` (https://git-scm.com)
- [ ] Rozpakowane pliki projektu

## 1. Zmień hasło

Domyślne hasło w `index.html` jest publicznie znane. **Zawsze** zmień przed deployem.

Wygeneruj hash:

**macOS / Linux:**
```bash
echo -n "twoje-nowe-haslo" | shasum -a 256
```

**Windows PowerShell:**
```powershell
$bytes = [System.Text.Encoding]::UTF8.GetBytes("twoje-nowe-haslo")
-join ((New-Object System.Security.Cryptography.SHA256Managed).ComputeHash($bytes) | ForEach-Object { $_.ToString("x2") })
```

**Przeglądarka (F12 → Console):**
```javascript
await crypto.subtle.digest('SHA-256', new TextEncoder().encode('twoje-nowe-haslo'))
  .then(b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''))
```

W `index.html` znajdź linię:
```javascript
const PASSWORD_HASH = "b508f84ec91e4d4ad20a7d99054b2f1e1b3ab311e45edbd639376ef99b73df60";
```
Podmień wartość na wygenerowany hash.

**Dobre hasło**: minimum 12 znaków, nie słownikowe.

## 2. Utwórz repo na GitHub

Zaloguj się → **New repository**:

- **Repository name**: neutralna nazwa — `dashboard-2026`, `analytics-static`, `data-viz-demo`
- **Description**: puste lub generic — *"Static data visualization"*
- **Visibility**: Public lub Private (zależy od planu)
- **Initialize this repository**: odhacz wszystko (dodamy własne pliki)

Klik **Create repository**.

## 3. Wrzuć pliki

```bash
cd projekt/

git init
git config user.email "twoj@email.com"
git config user.name "Twoje Imię"

git add .
git commit -m "initial"

git remote add origin https://github.com/LOGIN/NAZWA-REPO.git
git branch -M main
git push -u origin main
```

Gdy git poprosi o hasło — to NIE jest hasło do GitHub. Wygeneruj Personal Access Token:
**Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token**
Wymagany scope: `repo`.

## 4. Włącz GitHub Pages

Na stronie repo:

1. **Settings** (zębatka w prawym górnym rogu)
2. Lewe menu → **Pages**
3. Sekcja **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
   - **Save**
4. Czekaj ~60 sekund
5. Odśwież stronę → zobaczysz:
   > ✅ Your site is live at `https://LOGIN.github.io/NAZWA-REPO/`

## 5. Sprawdź

Otwórz URL. Powinno pokazać się okno z hasłem. Wpisz — raport się wyświetli.

Błędy? F12 → Console:
- Pliki w podfolderze zamiast w root → przenieś do root
- Chart.js nie ładuje → sprawdź połączenie z cdnjs.cloudflare.com

## Aktualizacja danych

```bash
# edytuj data.js (np. w VS Code)
git add data.js
git commit -m "update"
git push
```

GitHub Pages odświeża się automatycznie w ~30-60 sekund.

## Rozwiązywanie problemów

**Hash nie zgadza się** — użyj `-n` w `echo` (bez tego dodaje newline który zmienia hash).

**404 po deployu** — pierwsza publikacja może zająć do 5 minut. Odśwież za chwilę.

**Chcesz wylogować wszystkich** — zmień `AUTH_KEY` w `index.html` z `"raport-unlocked-v1"` na `"raport-unlocked-v2"`.

**Usunięcie projektu** — Settings → Danger Zone → Delete this repository.

## Bezpieczeństwo

Password-gate to zabezpieczenie kosmetyczne — chroni przed przypadkowym otwarciem, nie przed zdeterminowanym napastnikiem.

Jeśli ktoś otworzy bezpośredni URL do `data.js` (`github.com/LOGIN/REPO/blob/main/data.js`), zobaczy wszystkie dane bez podania hasła. Dlatego:

1. **Używaj neutralnej nazwy repo**
2. **Nie dodawaj opisu z danymi osobowymi**
3. **Rozważ anonimizację danych w `data.js`** — identyfikatory zamiast nazwisk, skróty zamiast pełnych nazw
4. Jeśli dane muszą być chronione — użyj Cloudflare Pages + Access zamiast GitHub Pages

## Alternatywa: Cloudflare Pages + Access (darmowe, silniejsze)

Dla prawdziwej autoryzacji (nie tylko gate):

1. Połącz repo z [Cloudflare Pages](https://pages.cloudflare.com)
2. Włącz [Cloudflare Access](https://www.cloudflare.com/products/zero-trust/access/) — free do 50 użytkowników
3. Skonfiguruj listę dozwolonych emaili

Efekt: bez prawidłowego emaila użytkownik w ogóle nie zobaczy HTML strony. Prawdziwe zabezpieczenie, nie kosmetyczne.
