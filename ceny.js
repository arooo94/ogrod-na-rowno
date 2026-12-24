/* =========================================================
   CENY – jeden wspólny plik dla strony głównej i kalkulatora.
   Zmieniaj ceny tylko tutaj. Para [od, do] to widełki w zł brutto.
   Skąd te kwoty: plik CENY-ZRODLA.md (porównanie z Podkarpaciem: 20.12.2026).
   ========================================================= */
const CENY = {
  // KOSZENIE
  ranty: {
    zaMetr: [1.2, 1.8],          // podkaszarka: obrzeża, płoty, rabaty – za metr bieżący
    wywozZaMetr: [0.1, 0.2],
  },
  kosiarka: {
    zaM2: [0.5, 0.8],             // małe i średnie trawniki
    wywozZaM2: [0.06, 0.12],     // skoszona trawa
  },
  traktorek: {
    zaM2: [0.2, 0.35],           // duże powierzchnie, od ok. 1500 m²
    wywozZaM2: [0.04, 0.08],
  },

  // ŻYWOPŁOTY – za metr bieżący, zależnie od wysokości
  zywoplot: {
    niski:  [13, 16],            // do 1,5 m
    sredni: [15, 20],            // 1,5–2,5 m
    wysoki: [20, 30],            // ponad 2,5 m
    wywozZaMetr: [3, 6],
  },

  // DRZEWA – za 1 drzewo, zależnie od wysokości
  drzewa: {
    male:    [100, 250],         // do 2,5 m (owocowe, ozdobne)
    srednie: [250, 450],         // 2,5–5 m
    duze:    [450, 900],         // ponad 5 m
    wywozZaDrzewo: { male: [30, 50], srednie: [60, 100], duze: [150, 250] },
    // Wycinka piłą spalinową (na życzenie, także większe drzewa) – za 1 drzewo
    wycinka: { male: [200, 300], srednie: [400, 750], duze: [900, 1800] },
    wywozWycinka: { male: [50, 100], srednie: [120, 250], duze: [300, 600] },
  },

  // JESIEŃ – grabienie liści, za m²
  liscie: {
    zaM2: [0.8, 1.8],
    wywozZaM2: [0.4, 0.8],       // worki i wywóz liści
    razyWSezonie: 3,             // przy stałej opiece: 3 razy jesienią
  },

  // DODATKI DO TRAWNIKA (liczone od powierzchni trawnika, raz w sezonie)
  wertykulacja: [1.8, 2.5],      // za m²
  nawozenie: [0.4, 0.8],         // za m², razem z nawozem

  // ZIMA – odśnieżanie, za m² przy jednym wyjeździe
  odsniezanie: {
    prywatnie: { zaM2: [2, 4], minimum: 120 },        // podjazd, chodnik przy domu
    firma:     { zaM2: [2.5, 4.5], minimum: 250 },    // firmy, wspólnoty, parkingi
    wyjazdowWMiesiacu: 4,        // tyle wyjazdów liczymy w abonamencie na miesiąc
    miesiecySezonu: 4,           // grudzień–marzec
    rabatAbonament: 0.15,        // abonament 15% taniej niż pojedyncze wyjazdy
  },

  // OGÓLNE
  dojazdZaKm: [1.5, 2],          // poza Przemyślem, liczone tam i z powrotem, przy każdej wizycie
  rabatStalaOpieka: 0.10,        // stała opieka w sezonie: 10% taniej
  tygodniSezonu: 30,             // sezon koszenia: ok. kwiecień–październik
  minimumZaWizyte: 120,          // najmniejsza kwota za jedną wizytę
  zaokraglenie: 10,              // wyniki zaokrąglane do 10 zł
};

// Szybki wybór wielkości trawnika (kosiarka): wartość suwaka i górna granica przedziału (m²).
// Duże powierzchnie to osobna usługa: koszenie traktorkiem.
const TRAWNIK = {
  mala:    { m2: 300,  doM2: 500 },
  srednia: { m2: 1000, doM2: Infinity },
};

// Od tej powierzchni proponujemy koszenie traktorkiem zamiast kosiarki
const TRAKTOREK_OD_M2 = 1500;

const EMAIL = 'arkadiusz.mielnik@example.com';   // DANE PRZYKŁADOWE
