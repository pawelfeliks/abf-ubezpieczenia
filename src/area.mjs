import c from "../site.config.mjs";
import { areaMap } from "./scenes.mjs";

// Miejscowości wokół biura. Odległości są w linii prostej od biura w Strzebiniu.
export const towns = [
  { id: "koszecin", name: "Koszęcin", at: "w Koszęcinie", km: 5, lat: 50.6333, lng: 18.8333, href: "/ubezpieczenia-koszecin/", wiki: "https://en.wikipedia.org/wiki/Kosz%C4%99cin" },
  { id: "kalety", name: "Kalety", at: "w Kaletach", km: 5, lat: 50.5667, lng: 18.9, href: "/ubezpieczenia-kalety/", wiki: "https://en.wikipedia.org/wiki/Kalety" },
  { id: "boronow", name: "Boronów", at: "w Boronowie", km: 6, lat: 50.6667, lng: 18.9, href: "/okolice-strzebinia/#boronow" },
  { id: "wozniki", name: "Woźniki", at: "w Woźnikach", km: 11, lat: 50.5833, lng: 19.05, href: "/okolice-strzebinia/#wozniki" },
  { id: "lubliniec", name: "Lubliniec", at: "w Lublińcu", km: 16, lat: 50.6667, lng: 18.6833, href: "/okolice-strzebinia/#lubliniec" },
];

// Dalej niż sięga mapka, ale wciąż w zasięgu dojazdu.
export const farTowns = [
  { id: "tarnowskie-gory", name: "Tarnowskie Góry" },
  { id: "czestochowa", name: "Częstochowa" },
];

// Każda strona ma własną treść. Nie powielaj jej dla kolejnych miejscowości:
// Google traktuje prawie identyczne strony miast jako spam (doorway pages).
export const townPages = [
  {
    slug: "ubezpieczenia-koszecin",
    town: towns[0],
    title: "Ubezpieczenia Koszęcin: OC, AC, dom i firma | Anna Błaszczyk-Feliks",
    description: `Ubezpieczenia w Koszęcinie: samochód, dom, firma. Biuro w tej samej gminie, kilka kilometrów dalej, dojazd do klienta lub zdalnie. Telefon ${c.phone}.`,
    teaser: "Ta sama gmina co biuro. O rejestracji auta w Lublińcu i o tym, co stoi na działce, a nie zawsze jest w polisie na dom.",
    h1: "Ubezpieczenia w Koszęcinie",
    lead: "Biuro mam w Strzebiniu, czyli w tej samej gminie, kilka kilometrów od Koszęcina. Możesz wpaść do mnie, umówić się u siebie albo załatwić wszystko przez telefon.",
    sections: [
      {
        h: "Kupujesz auto? Najpierw polisa, potem Lubliniec",
        p: [
          "Mieszkańcy gminy Koszęcin rejestrują samochody w Starostwie Powiatowym w Lublińcu. Polisa OC jest na liście dokumentów do rejestracji, więc warto mieć ją gotową, zanim tam pojedziesz.",
          "Przy używanym aucie sprawdzimy razem, czy przeszło na Ciebie OC poprzedniego właściciela i do kiedy działa. Taka polisa nie przedłuży się sama na kolejny rok.",
        ],
        link: ["/ubezpieczenia-komunikacyjne/", "Więcej o OC i AC"],
      },
      {
        h: "Dom z garażem, stodołą albo warsztatem",
        p: [
          "Na działce często stoi coś więcej niż sam dom. Garaż wolnostojący, budynek gospodarczy i ogrodzenie nie zawsze są objęte polisą na dom, dlatego przy wycenie wymieniamy je osobno.",
          "Jeśli dom stoi przy lesie, pytam też o drzewa w pobliżu dachu i o to, jak towarzystwo rozumie „silny wiatr”. W warunkach ubezpieczenia bywa podana konkretna prędkość.",
        ],
        link: ["/ubezpieczenia-majatkowe/", "Więcej o ubezpieczeniu domu"],
      },
    ],
    faq: [
      ["Czy przyjedziesz do Koszęcina lub sąsiedniej wsi?", "Tak, dojeżdżam do klientów, także do Rusinowic, Sadowa, Wierzbia czy Piłki. Zadzwoń, a ustalimy termin."],
      ["Gdzie w pobliżu Koszęcina jest biuro?", `W Strzebiniu, przy ${c.street}. Od poniedziałku do piątku jest czynne od ${c.hours[0].open} do ${c.hours[0].close}, w sobotę od ${c.hours[1].open} do ${c.hours[1].close}. Przed przyjazdem zadzwoń.`],
    ],
  },
  {
    slug: "ubezpieczenia-kalety",
    town: towns[1],
    title: "Ubezpieczenia Kalety: OC, AC, dom i domek | Anna Błaszczyk-Feliks",
    description: `Ubezpieczenia w Kaletach: samochód, dom nad Małą Panwią, domek w Zielonej, firma. Biuro kilka kilometrów dalej, dojazd lub zdalnie. Telefon ${c.phone}.`,
    teaser: "Dom blisko Małej Panwi, domek letniskowy w Zielonej i auto rejestrowane w innym powiecie: na co uważać przy wyborze polisy.",
    h1: "Ubezpieczenia w Kaletach",
    lead: "Z Kalet do mojego biura w Strzebiniu jest kilka kilometrów. Porównam dla Ciebie oferty kilku towarzystw, a spotkać możemy się u mnie, u Ciebie albo przez telefon.",
    sections: [
      {
        h: "Dom blisko Małej Panwi",
        p: [
          "Jeśli mieszkasz niedaleko rzeki albo zbiorników w Zielonej, sprawdź swój adres na mapach zagrożenia powodziowego w rządowym <a class=\"link\" href=\"https://wody.isok.gov.pl/hydroportal.html\" rel=\"noopener\">Hydroportalu</a> i powiedz mi, co pokazały.",
          "Powódź często trzeba dokupić do polisy osobno, a ochrona od niej zwykle zaczyna działać dopiero po 2–4 tygodniach. Dlatego nie warto czekać z tym na prognozę ulew.",
        ],
        link: ["/ubezpieczenia-majatkowe/", "Więcej o ubezpieczeniu domu"],
      },
      {
        h: "Domek letniskowy w Zielonej",
        p: [
          "Domek, w którym nikt nie mieszka zimą, ubezpiecza się na innych zasadach niż dom całoroczny. Zanim podpiszesz umowę, sprawdzimy trzy rzeczy: jak długo może stać pusty, czy polisa obejmuje włamanie i czy drewniana konstrukcja zmienia warunki.",
        ],
      },
      {
        h: "Inny powiat, ta sama polisa",
        p: [
          "Kalety leżą w powiecie tarnogórskim, więc samochód rejestrujesz w Tarnowskich Górach, a nie w Lublińcu. Na zakup ubezpieczenia to nie wpływa. OC i AC kupisz u mnie tak samo jak ktoś ze Strzebinia.",
        ],
        link: ["/ubezpieczenia-komunikacyjne/", "Więcej o OC i AC"],
      },
    ],
    faq: [
      ["Czy dojeżdżasz do Miotka, Zielonej i Truszczycy?", "Tak, dojeżdżam do klientów w całych Kaletach. Termin ustalamy telefonicznie."],
      ["Mam dom w Kaletach na kredyt. Czy bank przyjmie polisę od agenta?", "Zwykle tak, jeśli polisa spełnia warunki z umowy kredytowej. Przygotuj tę umowę albo listę wymagań, a sprawdzę, co musi się w polisie znaleźć."],
    ],
  },
];

export const around = {
  slug: "okolice-strzebinia",
  title: "Ubezpieczenia Boronów, Woźniki, Lubliniec | Anna Błaszczyk-Feliks",
  description: `Agentka ubezpieczeniowa z dojazdem do ${c.travelKm} km od Strzebinia: Boronów, Woźniki, Lubliniec, Tarnowskie Góry, Częstochowa. Telefon ${c.phone}.`,
  h1: "Ubezpieczenia w okolicy Strzebinia",
  lead: `Biuro mam w Strzebiniu, a do klientów dojeżdżam w promieniu ${c.travelKm} km, aż do Częstochowy i Tarnowskich Gór. Jeśli mieszkasz dalej, załatwimy sprawę przez telefon.`,
  sections: [
    {
      town: towns[2],
      h: "Boronów",
      p: [
        "Z Boronowa do biura jest kilka kilometrów. Jeśli ogrzewasz dom kominkiem albo piecem, przygotuj do rozmowy protokół z ostatniego przeglądu komina. Po pożarze towarzystwo może o niego zapytać, a brak przeglądu bywa powodem sporu o odszkodowanie.",
        "To samo dotyczy przeglądu instalacji gazowej i elektrycznej.",
      ],
    },
    {
      town: towns[3],
      h: "Woźniki",
      p: [
        "Przy Woźnikach jest węzeł autostrady A1. Jeśli codziennie jeździsz nią do pracy, przy wyborze polisy na auto patrzymy nie tylko na OC i AC, ale też na assistance.",
        "Liczą się trzy rzeczy: na ile kilometrów obejmuje holowanie, czy działa przy zwykłej awarii, a nie tylko po wypadku, i czy dostaniesz auto zastępcze.",
      ],
    },
    {
      town: towns[4],
      h: "Lubliniec",
      p: [
        "Nie musisz jechać z Lublińca do biura. Przyjadę do Ciebie albo załatwimy sprawę przez telefon. Samochód i tak rejestrujesz na miejscu, w tamtejszym starostwie.",
        "Jeśli mieszkasz w bloku, zapytaj mnie o OC w życiu prywatnym. To ono pokrywa szkodę, gdy na przykład pęknie wężyk od pralki i zalejesz sąsiada.",
      ],
    },
    {
      town: farTowns[0],
      h: "Tarnowskie Góry",
      p: [
        "Pod miastem i okolicą jest ponad 150 km wyrobisk po dawnych kopalniach srebra, ołowiu i cynku. Jeśli kupujesz tu dom lub działkę, sprawdź najpierw, co jest pod spodem.",
        "Szkody górnicze są zwykle wyłączone z ubezpieczenia domu. Przeczytamy razem, co dokładnie mówi o tym umowa.",
      ],
    },
    {
      town: farTowns[1],
      h: "Częstochowa",
      p: [
        "Wynajmujesz komuś mieszkanie, na przykład studentom? Powiedz o tym przy wycenie. Jeśli towarzystwo nie wie o najmie, może obniżyć wypłatę albo jej odmówić.",
        "Jesteś najemcą? Możesz ubezpieczyć własne rzeczy i szkody, które niechcący wyrządzisz w cudzym mieszkaniu.",
      ],
    },
    {
      h: "Inna miejscowość",
      p: [
        "Tworóg, Herby, Koziegłowy, Miasteczko Śląskie? Też dojadę. Zadzwoń i powiedz, skąd jesteś, a umówimy termin.",
      ],
      link: ["/kontakt/", "Kontakt i godziny"],
    },
  ],
};

export const map = (active) => `<figure class="mapfig">${areaMap(towns, active)}<figcaption>Odległości od biura w linii prostej. Dojeżdżam do ${c.travelKm} km, więc także poza mapkę.</figcaption></figure>`;
