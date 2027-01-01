import { spotCar, spotHouse, spotShop } from "./scenes.mjs";

// Treść podstron z ofertą. Opisy są ogólne; konkretny zakres zawsze wynika z OWU.
export const services = [
  {
    slug: "ubezpieczenia-komunikacyjne",
    nav: "Auto",
    name: "Ubezpieczenia komunikacyjne",
    title: "OC i AC Strzebiń, Koszęcin, Kalety | Anna Błaszczyk-Feliks",
    description:
      "Ubezpieczenie samochodu OC i AC w Strzebiniu, Koszęcinie, Kaletach i okolicy. Porównanie ofert, wycena przez telefon: 604 363 681.",
    h1: "Ubezpieczenie samochodu: OC i AC",
    lead: "Podajesz dane auta i kierowcy, a ja sprawdzam oferty i mówię, czym naprawdę się różnią. Wycenę możesz dostać przez telefon, bez wizyty w biurze.",
    local: "Ubezpieczam kierowców ze Strzebinia, Koszęcina, Kalet i okolicy.",
    teaser: "OC i AC dla Twojego samochodu. Sprawdzam oferty i tłumaczę różnice, także te poza ceną.",
    art: spotCar,
    blocks: [
      ["OC", "Obowiązkowe dla zarejestrowanych pojazdów. Pokrywa szkody, które kierowca wyrządzi innym. Zakres OC określa ustawa, więc między ofertami różni się przede wszystkim cena i to, co można do polisy dołączyć."],
      ["AC", "Dobrowolne. Chroni Twój własny samochód, na przykład po kolizji z Twojej winy albo po kradzieży. Tu warunki potrafią się mocno różnić, dlatego przed podpisaniem omawiamy je punkt po punkcie."],
    ],
    askTitle: "Na co patrzymy, porównując AC",
    ask: [
      ["Sposób naprawy", "Czy szkoda jest rozliczana według faktur z warsztatu, czy według kosztorysu."],
      ["Udział własny", "Jaką część kosztów pokrywasz z własnej kieszeni przy każdej szkodzie."],
      ["Części", "Czy do naprawy liczone są części oryginalne, czy zamienniki, i czy potrącana jest amortyzacja."],
      ["Wartość auta", "Czy suma ubezpieczenia maleje w ciągu roku razem z wartością samochodu."],
    ],
    prepare: ["dowód rejestracyjny", "PESEL właściciela i współwłaścicieli", "datę uzyskania prawa jazdy", "aktualny przebieg", "datę końca obecnej polisy"],
    mail: "Proszę o wycenę ubezpieczenia samochodu.\n\nMarka, model i rok:\nKiedy kończy się obecna polisa:\nInteresuje mnie (OC / OC i AC):\nTelefon do kontaktu:\n",
    faq: [
      ["Kupuję używany samochód. Czy OC poprzedniego właściciela wystarczy?", "Polisa OC przechodzi na nowego właściciela i działa do końca okresu, na który ją zawarto. Nie przedłuży się jednak automatycznie na kolejny rok, więc nową trzeba kupić na czas. Możesz też wypowiedzieć ją wcześniej i wybrać inną ofertę. W wypowiedzeniu wpisz datę, a nową polisę zacznij następnego dnia, żeby nie było przerwy w ochronie."],
      ["Kiedy zadzwonić w sprawie nowej polisy?", "Najlepiej kilka tygodni przed końcem obecnej. Zostaje wtedy czas na porównanie ofert i na spokojne wypowiedzenie dotychczasowej umowy, jeśli zdecydujesz się na zmianę."],
    ],
  },
  {
    slug: "ubezpieczenia-majatkowe",
    nav: "Dom",
    name: "Ubezpieczenia majątkowe",
    title: "Ubezpieczenie domu Strzebiń, Koszęcin, Kalety | Błaszczyk-Feliks",
    description:
      "Ubezpieczenie domu i mieszkania w Strzebiniu, Koszęcinie, Kaletach i okolicy. Wariant dobrany do nieruchomości. Zadzwoń: 604 363 681.",
    h1: "Ubezpieczenie domu i mieszkania",
    lead: "Dom ubezpiecza się na wypadek zdarzeń, na które nie masz wpływu. Pomogę ustalić, co warto objąć ochroną i na jaką kwotę, żeby odszkodowanie wystarczyło na naprawę.",
    local: "Ubezpieczam domy i mieszkania w Strzebiniu, Koszęcinie, Kaletach i okolicy.",
    teaser: "Ochrona domu i mieszkania na wypadek zdarzeń losowych, w wariancie dobranym do nieruchomości.",
    art: spotHouse,
    blocks: [
      ["Mury i stałe elementy", "Budynek lub mieszkanie razem z tym, co jest w nim zamontowane na stałe, na przykład oknami, podłogami i instalacjami. To podstawa, której zwykle wymaga też bank przy kredycie."],
      ["Wyposażenie", "Meble, sprzęt i rzeczy osobiste. Ubezpiecza się je osobno, więc sama ochrona murów nie obejmie zalanej kanapy ani skradzionego laptopa."],
    ],
    askTitle: "O co pytam, zanim zaproponuję wariant",
    ask: [
      ["Kwota", "Ile kosztowałaby dziś odbudowa lub remont. Zaniżona suma ubezpieczenia oznacza niższe odszkodowanie."],
      ["Zagrożenia", "Jakie zdarzenia są dla Ciebie realne: pożar, wichura, zalanie, powódź, włamanie."],
      ["Otoczenie", "Czy na działce stoi garaż, budynek gospodarczy, ogrodzenie albo instalacja fotowoltaiczna."],
      ["Kredyt", "Czy bank wymaga cesji, czyli przeniesienia praw z polisy."],
    ],
    prepare: ["adres nieruchomości", "powierzchnię i rok budowy", "rodzaj konstrukcji i dachu", "szacunkową wartość domu i wyposażenia", "wymagania banku, jeśli masz kredyt"],
    mail: "Proszę o wycenę ubezpieczenia domu / mieszkania.\n\nMiejscowość:\nDom czy mieszkanie:\nPowierzchnia i rok budowy:\nKredyt hipoteczny (tak / nie):\nTelefon do kontaktu:\n",
    faq: [
      ["Mam ubezpieczenie z banku. Czy mogę je zmienić?", "Bank zwykle akceptuje polisę kupioną gdzie indziej, jeśli spełnia warunki z umowy kredytowej. Przygotuj tę umowę albo listę wymagań banku, a sprawdzimy to razem."],
      ["Czy można ubezpieczyć dom w budowie?", "Takie ubezpieczenia są dostępne na rynku, ale zasady różnią się między towarzystwami. Zadzwoń i powiedz, na jakim etapie jest budowa, a sprawdzę możliwości."],
    ],
  },
  {
    slug: "ubezpieczenia-dla-firm",
    nav: "Firma",
    name: "Ubezpieczenia dla firm",
    title: "Ubezpieczenia dla firm, Strzebiń i okolice | Anna Błaszczyk-Feliks",
    description:
      "Ubezpieczenia dla firm i jednoosobowych działalności w Strzebiniu, Koszęcinie, Kaletach i okolicy, także dla branży IT. Zadzwoń: 604 363 681.",
    h1: "Ubezpieczenia dla firm i jednoosobowych działalności",
    lead: "Warsztat, sklep i programista na własnej działalności potrzebują czegoś zupełnie innego. Zaczynamy od rozmowy o tym, co robisz, i na tej podstawie przygotowuję propozycję.",
    local: "Ubezpieczam firmy w Strzebiniu, Koszęcinie, Kaletach i okolicy.",
    teaser: "Dla przedsiębiorstw i jednoosobowych działalności, także z branży IT. Każda propozycja jest indywidualna.",
    art: spotShop,
    blocks: [
      ["Majątek firmy", "Lokal, maszyny, towar i sprzęt, bez których nie da się pracować. Ustalamy, co jest Twoje, co wynajmujesz i co wozisz ze sobą do klientów."],
      ["Odpowiedzialność", "Szkody, które Twoja firma może wyrządzić klientom lub innym osobom. Ważna zwłaszcza wtedy, gdy ubezpieczenia OC wymaga kontrakt."],
    ],
    askTitle: "O czym porozmawiamy",
    ask: [
      ["Działalność", "Czym zajmuje się firma na co dzień, nie tylko jaki ma kod PKD."],
      ["Umowy", "Czy kontrahent wymaga polisy i na jaką sumę."],
      ["Miejsce pracy", "Czy pracujesz w lokalu, u klienta, czy zdalnie."],
      ["Ludzie", "Czy zatrudniasz pracowników albo korzystasz z podwykonawców."],
    ],
    prepare: ["NIP firmy", "opis tego, czym się zajmujesz", "przybliżony roczny obrót", "listę ważniejszego sprzętu", "zapisy o ubezpieczeniu z umów z klientami"],
    mail: "Proszę o propozycję ubezpieczenia dla firmy.\n\nCzym zajmuje się firma:\nForma działalności (JDG / spółka):\nCo chcę ubezpieczyć:\nTelefon do kontaktu:\n",
    faq: [
      ["Prowadzę jednoosobową działalność w IT. Czy to też dla mnie?", "Tak. Przygotowuję propozycje również dla osób z branży IT na własnej działalności. Jeśli klient wymaga polisy, prześlij mi zapis z umowy, a dobierzemy zakres do niego."],
      ["Czy spotkanie musi odbyć się w biurze?", "Nie. Możemy omówić wszystko przez telefon lub online, mogę też przyjechać do Ciebie."],
    ],
  },
];
