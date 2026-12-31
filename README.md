# Ubezpieczenia Anna Błaszczyk-Feliks

Statyczna strona agentki ubezpieczeniowej, przygotowana do publikacji na Cloudflare Pages. Bez frameworka i bez zależności: `build.mjs` składa gotowe pliki HTML w katalogu `dist/`.

## Do uzupełnienia

Tych danych nie było w źródłach. Strona ich nie pokazuje, dopóki nie wpiszesz ich w `site.config.mjs`:

- `nip`: NIP
- `rau`: numer w rejestrze agentów ubezpieczeniowych KNF
- `insurers`: lista towarzystw
- `photo`: zdjęcie Anny (plik wgraj do `static/`), do tego czasu jest ilustracja
- `reviews`: prawdziwe opinie klientów

Przed publikacją Anna powinna przeczytać opisy ubezpieczeń (`src/services.mjs`), częste pytania i politykę prywatności (`src/pages.mjs`).

## Publikacja na Cloudflare Pages

1. W panelu Cloudflare otwórz **Workers & Pages**, wybierz **Create application**, a na dole strony przejście do Pages (**Get started** lub **Continue to Pages**).
2. Wybierz **Import an existing Git repository** i wskaż to repozytorium.
3. Ustaw:
   - Project name: `abf-ubezpieczenia`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Zapisz i opublikuj (**Save and Deploy**).
5. Jeśli Cloudflare nada inny adres niż `https://abf-ubezpieczenia.pages.dev` albo podepniesz własną domenę, zmień `siteUrl` w `site.config.mjs`. Od tego zależą adresy kanoniczne, mapa strony i podglądy linków.
6. Dodaj stronę w Google Search Console i zgłoś w niej `/sitemap.xml`.

Każda kolejna zmiana na gałęzi produkcyjnej publikuje się sama. Można też wdrożyć z własnego komputera: `npm run deploy`.

## Praca lokalna

Wymagany Node.js 20 lub nowszy.

```sh
npm run dev     # buduje i uruchamia podgląd z nagłówkami Cloudflare
npm run check   # buduje i sprawdza linki, tytuły, opisy i dane strukturalne
```

| Co chcesz zmienić | Gdzie |
| --- | --- |
| Telefon, adres, godziny, linki | `site.config.mjs` |
| Treść podstron z ofertą | `src/services.mjs` |
| Strona główna, kontakt, polityka prywatności | `src/pages.mjs` |
| Wygląd | `src/style.css` |
| Ilustracje | `src/scenes.mjs` |
| Obraz podglądu linku i ikony | `static/` |

Nagłówki bezpieczeństwa w `static/_headers` pozwalają tylko na pliki z tej strony. Jeśli dodasz analitykę, mapę lub inny zewnętrzny skrypt, dopisz tam jego adres i zaktualizuj politykę prywatności.

## Grafiki i czcionki

Ilustracje powstały na potrzeby tej strony, więc nie wymagają licencji ani podpisu. Czcionki Gabarito i Figtree są na licencji SIL Open Font License, jej treść leży w `static/fonts/`.
