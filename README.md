# Strona portfolio

Statyczna strona (HTML, CSS, JavaScript) bez żadnych narzędzi do budowania.

## Pliki

- `content.js` – cała treść strony. Tylko ten plik edytujesz na co dzień.
- `index.html`, `style.css`, `script.js` – wygląd i działanie.
- `CNAME` – nazwa Twojej domeny (zmień na własną, patrz niżej).

Podgląd lokalny: otwórz `index.html` w przeglądarce (potrzebny internet do czcionek Google).

## Wdrożenie na GitHub Pages

1. Na GitHubie utwórz publiczne repozytorium, np. `portfolio`.
2. Wgraj do niego wszystkie pliki z tego folderu (`Add file` → `Upload files`).
3. W pliku `CNAME` wpisz swoją domenę, np. `twojadomena.pl`. Jedna linia, bez `https://`. Jeśli nie chcesz jeszcze domeny, usuń ten plik.
4. `Settings` → `Pages` → `Source`: `Deploy from a branch`, gałąź `main`, folder `/ (root)` → `Save`.
5. Po minucie strona działa pod adresem `https://twoj-login.github.io/portfolio/`.

## Domena z OVHcloud

W panelu OVH: `Web Cloud` → `Nazwy domen` → Twoja domena → zakładka `Strefa DNS`.

1. Usuń istniejące rekordy `A` i `AAAA` dla domeny głównej oraz rekord `CNAME` dla `www`, jeśli wskazują na domyślny hosting OVH lub parking.
2. Dodaj cztery rekordy `A` (pole subdomeny puste) o wartościach:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
3. Dodaj rekord `CNAME`: subdomena `www`, cel `twoj-login.github.io.` (z kropką na końcu).
4. Na GitHubie: `Settings` → `Pages` → `Custom domain` → wpisz domenę → `Save`.
5. Gdy GitHub zakończy sprawdzanie DNS, zaznacz `Enforce HTTPS`.

Zmiany DNS mogą być widoczne dopiero po kilku godzinach, czasem do doby. Aktualne adresy IP GitHuba sprawdź w dokumentacji GitHub Pages, bo mogą się zmienić.

## Jak dodać projekt

W `content.js`, w `projects.items`, skopiuj cały blok od `{` do `}` razem z przecinkiem i zmień teksty. Najnowsze projekty daj na górze.

W tym samym obiekcie projektu ustaw `slug` (część adresu podstrony) oraz `theme`. Dłuższy opis podstrony edytujesz w polu `details`: `overviewTitle`, `overview`, `scopeTitle`, `scope`, `technologiesTitle` i `technologies`. Link do repozytorium wpisz w `repoUrl`, a link do działającej aplikacji w `appUrl`; zostaw pusty tekst `""`, jeśli nie chcesz pokazywać danego przycisku. Wszystkie napisy podstron wyświetlane w kafelku i na stronie projektu są pobierane z `content.js`.
