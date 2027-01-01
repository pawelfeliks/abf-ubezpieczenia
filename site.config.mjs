// Wszystkie dane, które zmieniają się bez dotykania kodu.
// Pola z wartością null lub [] są DO UZUPEŁNIENIA: strona ich nie pokazuje,
// a `npm run build` wypisuje ich listę.
export default {
  // Docelowy adres strony. Trafia do canonical, sitemap.xml i podglądów linków.
  // Teraz to adres z Cloudflare: nazwa projektu i subdomena konta. Zmień po podpięciu własnej domeny.
  siteUrl: "https://abf-ubezpieczenia.peterneumann7695.workers.dev",

  name: "Anna Błaszczyk-Feliks",
  business: "Ubezpieczenia Anna Błaszczyk-Feliks",
  since: 1994,
  phone: "604 363 681",
  phoneIntl: "+48604363681",
  email: "anna-feliks4@wp.pl",
  street: "ul. Powstańców Śląskich 5b",
  postalCode: "42-288",
  city: "Strzebiń",
  region: "śląskie",
  geo: { lat: 50.612994, lng: 18.896211 },
  // open: null = zamknięte. Dni jak w Date.getDay(): 0 = niedziela.
  hours: [
    { label: "Poniedziałek–piątek", days: [1, 2, 3, 4, 5], open: "10:00", close: "19:00" },
    { label: "Sobota", days: [6], open: "10:00", close: "12:00" },
    { label: "Niedziela", days: [0], open: null, close: null },
  ],
  travelKm: 30, // jak daleko od biura Anna dojeżdża do klientów
  facebook: "https://www.facebook.com/people/Ubezpieczenia-Anna-B%C5%82aszczyk-Feliks/100084563166086/",
  contactForm:
    "https://docs.google.com/forms/d/e/1FAIpQLSfGRs75AdJY4ExxGq-yq0nZUM6DcAVg9Na7b149FdQRGI6EdA/viewform",

  // ---------- DO UZUPEŁNIENIA ----------
  nip: null, // np. "123-456-78-90"
  rau: null, // numer w rejestrze agentów ubezpieczeniowych KNF
  insurers: [], // nazwy towarzystw, np. ["Towarzystwo A", "Towarzystwo B"]
  googleProfile: null, // link do wizytówki Anny w Mapach Google
  photo: null, // np. "/anna.jpg", plik wgrany do katalogu static/
  reviews: [], // prawdziwe opinie: [{ text: "…", author: "Imię" }]
};
