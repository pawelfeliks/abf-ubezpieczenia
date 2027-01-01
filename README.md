# Ubezpieczenia Anna Błaszczyk-Feliks

Statyczna strona agentki ubezpieczeniowej, przygotowana do publikacji na Cloudflare Pages. Bez frameworka i bez zależności: `build.mjs` składa gotowe pliki HTML w katalogu `dist/`.

## Do uzupełnienia

Tych danych nie było w źródłach. Strona ich nie pokazuje, dopóki nie wpiszesz ich w `site.config.mjs`:

- `nip`: NIP
- `rau`: numer w rejestrze agentów ubezpieczeniowych KNF
- `insurers`: lista towarzystw
- `googleProfile`: link do wizytówki Anny w Mapach Google
- `photo`: zdjęcie Anny (plik wgraj do `static/`), do tego czasu jest ilustracja
- `reviews`: prawdziwe opinie klientów

Przed publikacją Anna powinna przeczytać opisy ubezpieczeń (`src/services.mjs`), strony miejscowości (`src/area.mjs`), częste pytania i politykę prywatności (`src/pages.mjs`).

## Publikacja na Cloudflare Pages

1. W panelu Cloudflare otwórz **Workers & Pages**, wybierz **Create application**, a na dole strony przejście do Pages (**Get started** lub **Continue to Pages**).
2. Wybierz **Import an existing Git repository** i wskaż to repozytorium.
3. Ustaw:
   - Project name: `abf-ubezpieczenia`
   - Production branch: `main`
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Zapisz i opublikuj (**Save and Deploy**).
5. Jeśli Cloudflare nada inny adres niż `https://abf-ubezpieczenia.pages.dev` albo podepniesz własną domenę, zmień `siteUrl` w `site.config.mjs`. Od tego zależą adresy kanoniczne, mapa strony i podglądy linków.
6. Przejdź przez listę z rozdziału [Pozycjonowanie](#pozycjonowanie-co-zrobić-poza-stroną).

Każda kolejna zmiana na gałęzi produkcyjnej publikuje się sama. Można też wdrożyć z własnego komputera: `npm run deploy`.

## Pozycjonowanie: co zrobić poza stroną

Strona jest przygotowana pod wyszukiwania typu „ubezpieczenia Koszęcin” czy „OC Kalety”. Przy takich hasłach Google pokazuje jednak najpierw mapę z firmami, a o miejscu na niej decydują [trafność, odległość i rozpoznawalność firmy](https://support.google.com/business/answer/7091?hl=pl). Pozycji nie da się kupić ani zagwarantować. Najwięcej dają kroki poniżej, w tej kolejności.

1. **Własna domena przed startem.** Zmiana adresu po kilku miesiącach oznacza przenoszenie wypracowanej pozycji. Po podpięciu domeny w Cloudflare popraw `siteUrl` w `site.config.mjs`.
2. **Wizytówka Google (Profil Firmy).** Zweryfikuj ją i uzupełnij:
   - nazwa: `Ubezpieczenia Anna Błaszczyk-Feliks`, bez dopisywania miejscowości i haseł
   - kategoria: agencja ubezpieczeniowa
   - adres, telefon i godziny dokładnie takie jak na stronie
   - obszar usług: Strzebiń, Koszęcin, Kalety, Boronów, Woźniki, Lubliniec
   - adres nowej strony oraz kilka prawdziwych zdjęć biura i Anny
   - opis do wklejenia:

     > Agentka ubezpieczeniowa z biurem w Strzebiniu w gminie Koszęcin. Zajmuję się ubezpieczeniami od 1994 roku. Prowadzę multiagencję, więc porównuję oferty wielu towarzystw. Pomagam wybrać OC i AC, ubezpieczenie domu i mieszkania oraz ubezpieczenia dla firm i jednoosobowych działalności. Przyjmuję w biurze, dojeżdżam do klientów w Koszęcinie, Kaletach i okolicy, obsługuję też przez telefon i online.

3. **Opinie.** Poproś o nie obecnych klientów i odpowiadaj na każdą. Zasady Google zabraniają dawania czegoś w zamian i proszenia wyłącznie zadowolonych. Wiadomość do wysłania:

   > Dzień dobry, będę wdzięczna za krótką opinię o mojej pracy w Google: [link]. Pomoże to innym osobom z okolicy. Dziękuję, Anna Błaszczyk-Feliks

4. **Google Search Console.** Dodaj domenę i zgłoś `/sitemap.xml`. Po 2–3 miesiącach sprawdź, na jakie hasła strona się pokazuje, i pod nie rozbuduj treść.
5. **Stara strona w Google Sites.** Konkuruje z nową o te same hasła. Wstaw na niej u góry link do nowej, a gdy nowa pojawi się w Google, cofnij publikację starej.
6. **Facebook i katalogi firm.** Dodaj adres strony na Facebooku. Załóż wpisy w Panoramie Firm, PKT.pl, Firmy.net, Cylex i Oferteo, bo te serwisy pojawiają się w wynikach dla okolicznych miejscowości. Nazwa, adres i telefon wszędzie takie same.

### Zasady przy rozbudowie

- Nie kopiuj strony jednej miejscowości dla kolejnych z podmienioną nazwą. Google uznaje takie strony za [spam](https://developers.google.com/search/docs/essentials/spam-policies). Nowa miejscowość potrzebuje własnej treści w `src/area.mjs`.
- Nie dodawaj list miejscowości bez treści, to też łamie te zasady.
- Każda strona ma własny tytuł i opis. Pilnuje tego `npm run check`.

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
| Miejscowości i mapka | `src/area.mjs` |
| Strona główna, kontakt, polityka prywatności | `src/pages.mjs` |
| Wygląd | `src/style.css` |
| Ilustracje | `src/scenes.mjs` |
| Obraz podglądu linku i ikony | `static/` |

Nagłówki bezpieczeństwa w `static/_headers` pozwalają tylko na pliki z tej strony. Jeśli dodasz analitykę, mapę lub inny zewnętrzny skrypt, dopisz tam jego adres i zaktualizuj politykę prywatności.

## Grafiki i czcionki

Ilustracje powstały na potrzeby tej strony, więc nie wymagają licencji ani podpisu. Czcionki Gabarito i Figtree są na licencji SIL Open Font License, jej treść leży w `static/fonts/`.
