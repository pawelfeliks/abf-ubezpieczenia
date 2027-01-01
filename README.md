# Ubezpieczenia Anna Błaszczyk-Feliks

Statyczna strona agentki ubezpieczeniowej, publikowana w Cloudflare jako Worker z samymi plikami statycznymi. Bez frameworka i bez zależności: `build.mjs` składa gotowe pliki HTML w katalogu `dist/`.

## Jedna domena, wiele stron

Cała strona działa na jednej domenie, więc wystarczy kupić jeden adres. Przykład dla `twojadomena.pl`:

| Adres | Kto na niego trafia |
| --- | --- |
| `twojadomena.pl` | osoba, która szuka agentki w Strzebiniu lub okolicy |
| `twojadomena.pl/ubezpieczenia-rolne/` i sześć innych polis | osoba, która szuka konkretnego ubezpieczenia |
| `twojadomena.pl/ubezpieczenia-koszecin/`, `…/ubezpieczenia-kalety/` | osoba, która szuka agenta w swojej miejscowości |
| `twojadomena.pl/okolice-strzebinia/` | osoba z dalszej okolicy, do 30 km od biura |

Google pokazuje w wynikach tę stronę, która najlepiej pasuje do pytania, a menu łączy wszystkie w całość. Nie kupuj osobnej domeny dla każdej miejscowości: Google podaje to jako przykład [nadużycia](https://developers.google.com/search/docs/essentials/spam-policies), jeśli takie adresy tylko kierują ludzi w jedno miejsce.

## Do uzupełnienia

Tych danych nie było w źródłach. Strona ich nie pokazuje, dopóki nie wpiszesz ich w `site.config.mjs`:

- `nip`: NIP
- `rau`: numer w rejestrze agentów ubezpieczeniowych KNF
- `insurers`: lista towarzystw
- `googleProfile`: link do wizytówki Anny w Mapach Google
- `photo`: zdjęcie Anny (plik wgraj do `static/`), do tego czasu jest ilustracja
- `reviews`: prawdziwe opinie klientów

Przed publikacją Anna powinna przeczytać opisy ubezpieczeń (`src/services.mjs`), strony miejscowości (`src/area.mjs`), częste pytania i politykę prywatności (`src/pages.mjs`).

## Publikacja w Cloudflare

Ustawienia są w `wrangler.toml`, więc w panelu wystarczy wskazać repozytorium.

1. W panelu Cloudflare otwórz **Workers & Pages**, kliknij **Create application**, a potem **From Git repository**.
2. Wybierz GitHub i repozytorium `abf-ubezpieczenia`.
3. Sprawdź, czy formularz ma te wartości:
   - nazwa projektu: `abf-ubezpieczenia`, dokładnie taka jak `name` w `wrangler.toml`, inaczej [publikacja się zatrzyma](https://developers.cloudflare.com/workers/ci-cd/builds/troubleshoot/)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Zapisz i opublikuj (**Save and Deploy**).
5. Strona będzie pod adresem `https://abf-ubezpieczenia.peterneumann7695.workers.dev`. Jeśli Cloudflare pokaże inny, wpisz go jako `siteUrl` w `site.config.mjs`. Od tego zależą adresy kanoniczne, mapa strony i podglądy linków.

Każda kolejna zmiana na gałęzi `main` publikuje się sama. Można też wdrożyć z własnego komputera: `npm run deploy`.

### Własna domena

Adres `workers.dev` nadaje się na próbę. Dla strony firmy Cloudflare [zaleca własną domenę](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/).

1. Kup domenę u polskiego rejestratora. Cloudflare [nie sprzedaje domen .pl](https://www.cloudflare.com/tld-policies/).
2. Dodaj ją w Cloudflare w dziale **Domains**, a u rejestratora zmień serwery DNS na te, które poda Cloudflare. Worker [działa tylko z domeną obsługiwaną przez Cloudflare](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/).
3. W projekcie `abf-ubezpieczenia` otwórz zakładkę **Domains** i dodaj domenę jako **Custom Domain**, osobno bez `www` i z `www`.
4. Wpisz nowy adres jako `siteUrl` w `site.config.mjs`.
5. Gdy strona działa już pod nową domeną, dopisz w `wrangler.toml` nad `[assets]` linię `workers_dev = false`. Stary adres przestanie działać i Google nie zobaczy tej samej strony w dwóch miejscach.
6. Przejdź przez listę z następnego rozdziału.

## Pozycjonowanie: co zrobić poza stroną

Strona jest przygotowana pod wyszukiwania typu „ubezpieczenia Koszęcin” czy „OC Kalety”. Przy takich hasłach Google pokazuje jednak najpierw mapę z firmami, a o miejscu na niej decydują [trafność, odległość i rozpoznawalność firmy](https://support.google.com/business/answer/7091?hl=pl). Pozycji nie da się kupić ani zagwarantować. Najwięcej dają kroki poniżej, w tej kolejności.

1. **Własna domena przed startem.** Zmiana adresu po kilku miesiącach oznacza przenoszenie wypracowanej pozycji. Kroki są w rozdziale [Własna domena](#własna-domena).
2. **Wizytówka Google (Profil Firmy).** Zweryfikuj ją i uzupełnij:
   - nazwa: `Ubezpieczenia Anna Błaszczyk-Feliks`, bez dopisywania miejscowości i haseł
   - kategoria: agencja ubezpieczeniowa
   - adres, telefon i godziny dokładnie takie jak na stronie
   - obszar usług: Google [nie pozwala wpisać promienia 30 km](https://support.google.com/business/answer/9157481?hl=pl), więc dodaj miejscowości po kolei (najwyżej 20): Strzebiń, Koszęcin, Kalety, Boronów, Woźniki, Lubliniec, Tarnowskie Góry, Częstochowa, Miasteczko Śląskie, Herby, Tworóg, Koziegłowy
   - usługi, jeśli Google pokaże to pole: wszystkie rodzaje ubezpieczeń z menu strony
   - adres nowej strony oraz kilka prawdziwych zdjęć biura i Anny
   - opis do wklejenia:

     > Agentka ubezpieczeniowa z biurem w Strzebiniu w gminie Koszęcin. Zajmuję się ubezpieczeniami od 1994 roku. Prowadzę multiagencję, więc porównuję oferty wielu towarzystw. Pomagam wybrać OC i AC, ubezpieczenie domu i mieszkania, polisę na życie, turystyczną, NNW i szkolną, a także ubezpieczenia dla firm, jednoosobowych działalności i gospodarstw rolnych. Przyjmuję w biurze i dojeżdżam do klientów do 30 km od Strzebinia, między innymi do Koszęcina, Kalet, Boronowa, Woźnik, Lublińca i Tarnowskich Gór. Obsługuję też przez telefon i online.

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
| Telefon, adres, godziny, zasięg dojazdu, linki | `site.config.mjs` |
| Treść podstron z ofertą | `src/services.mjs` |
| Miejscowości i mapka | `src/area.mjs` |
| Strona główna, kontakt, polityka prywatności | `src/pages.mjs` |
| Wygląd | `src/style.css` |
| Ilustracje | `src/scenes.mjs` |
| Obraz podglądu linku i ikony | `static/` |
| Ustawienia publikacji | `wrangler.toml` |

Nagłówki bezpieczeństwa w `static/_headers` pozwalają tylko na pliki z tej strony. Jeśli dodasz analitykę, mapę lub inny zewnętrzny skrypt, dopisz tam jego adres i zaktualizuj politykę prywatności.

## Grafiki i czcionki

Ilustracje powstały na potrzeby tej strony, więc nie wymagają licencji ani podpisu. Czcionki Gabarito i Figtree są na licencji SIL Open Font License, jej treść leży w `static/fonts/`.
