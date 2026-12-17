# Skąd są ceny w kalkulatorze

Ceny są w pliku `ceny.js`. Korzystają z niego strona główna i osobny kalkulator w `kalkulator-wyceny/`.

Źródła sprawdziłem 17 grudnia 2026. To ceny orientacyjne z portali z cennikami (kb.pl, muratordom.pl, cenauslug.pl). Same portale piszą, że to szacunki zebrane z ofert w internecie, a nie oferta handlowa. Cenników firm z samego Przemyśla w sieci prawie nie ma, więc tam, gdzie się dało, brałem dane dla Przemyśla i Podkarpacia, a w pozostałych przypadkach średnie krajowe. Wszystkie kwoty są brutto.

Przed publikacją warto porównać je z 2–3 lokalnymi firmami i poprawić `ceny.js`.

## Koszenie

| Usługa | Dane ze źródeł | Przyjęte w `ceny.js` |
|---|---|---|
| Kosiarka, małe i średnie trawniki | Przemyśl: 0,66 zł/m² brutto, wysoka trawa razem z wywozem ([kb.pl, Przemyśl](https://kb.pl/cenniki/miejskie/koszenie-trawy/przemysl/), 29.04.2026). Podkarpackie: 0,62–0,74 zł/m² ([muratordom.pl](https://muratordom.pl/cenniki-budowlane/cennik-uslug-ogrodniczych-2026-zobacz-aktualne-ceny-w-calej-polsce-aa-rUuA-ZoWK-8tVG.html), 28.01.2026). Polska: 0,70–1,20 zł/m² ([kb.pl](https://kb.pl/aktualnosci/ogrod/ceny-uslug-ogrodniczych-2026/), 20.04.2026) | 0,40–0,65 zł/m² bez wywozu. Regularnie koszony trawnik jest tańszy niż zarośnięty |
| Traktorek, duże powierzchnie | Przemyśl, kosiarka rotacyjna: 2080 zł/ha brutto, czyli ok. 0,21 zł/m² ([kb.pl, Przemyśl](https://kb.pl/cenniki/miejskie/koszenie-trawy/przemysl/)) | 0,20–0,35 zł/m² |
| Ranty podkaszarką | Przemyśl, kosa spalinowa: 1,42 zł/m² brutto ([kb.pl, Przemyśl](https://kb.pl/cenniki/miejskie/koszenie-trawy/przemysl/)). Rzeszów: 1,47 zł/m² ([kb.pl, Rzeszów](https://kb.pl/cenniki/miejskie/koszenie-trawy/rzeszow/)) | 1–2 zł za metr bieżący. Moje przeliczenie: pas ok. 0,5–1 m szerokości plus dokładna praca przy płotach i rabatach |

## Żywopłoty (za metr bieżący)

| Wysokość | Dane ze źródeł | Przyjęte |
|---|---|---|
| do 1,5 m | 12–17 zł/mb ([kb.pl](https://kb.pl/cenniki/uslugi/cennik-przycinania-drzew-i-krzewow-przez-ogrodnika/), 07.01.2026) | 12–17 zł |
| 1,5–2,5 m | do 2 m: 13–20 zł, do 2,5 m: 14–24 zł (kb.pl, jw.). Podkarpackie: 14,40–18,90 zł/mb (muratordom.pl, jw.) | 13–22 zł |
| ponad 2,5 m | kb.pl: wycena indywidualna. Powyżej 2 m: 20–35 zł/mb ([cenauslug.pl](https://cenauslug.pl/poradniki/pielegnacja-zywoplotu-ceny-uslug-i-wskazowki)) | 20–35 zł |

## Drzewa (za sztukę)

| Wielkość | Dane ze źródeł | Przyjęte |
|---|---|---|
| małe, do 2,5 m | 100–250 zł ([kb.pl](https://kb.pl/cenniki/uslugi/cennik-przycinania-drzew-i-krzewow-przez-ogrodnika/), 07.01.2026) | 100–250 zł |
| średnie, 2,5–5 m | 200–350 zł (kb.pl, jw.) | 200–350 zł |
| duże, ponad 5 m | 400–800 zł (kb.pl, jw.). Pielęgnacja z usuwaniem suszu: 450–1650 zł ([muratordom.pl](https://muratordom.pl/cenniki-budowlane/ile-kosztuje-wycinka-drzew-w-polsce-aktualny-cennik-na-2025-aa-cW6i-Qg7Y-SQ3c.html), dane na 2025) | 400–800 zł |

Uwaga: w kb.pl progi wysokości są podane dla drzew owocowych. Progi 2,5–5 m i ponad 5 m to moje dopasowanie. Duże drzewa, które trzeba ciąć z podnośnika albo metodą alpinistyczną, i tak wymagają oględzin.

### Wycinka piłą spalinową (dopisane 17.12.2026)

| Wielkość | Dane ze źródeł | Przyjęte |
|---|---|---|
| wszystkie | Wycinka tradycyjna: 300–2500 zł, alpinistyczna: 1200–5500 zł ([ongeo.pl](https://www.blog.ongeo.pl/ile-kosztuje-wyciecie-drzewa-cennik-wycinki-2026)). Warszawa, drzewo o obwodzie do 95 cm: 295 zł netto ([kb.pl, Warszawa](https://kb.pl/cenniki/miejskie/wycinka-drzew/warszawa/)) | małe 150–300 zł, średnie 300–700 zł, duże 700–2000 zł |
| wywóz drewna i gałęzi | moje założenie, ok. 100–250 zł/m³ | małe 50–100 zł, średnie 120–250 zł, duże 300–600 zł |

Wycinki z podnośnika i metodą alpinistyczną nie liczymy w kalkulatorze, bo wymagają oględzin. Przepisy: na prywatnej działce (cel niezwiązany z firmą) wycinkę trzeba zgłosić w gminie, gdy obwód pnia na wysokości 5 cm przekracza 80 cm (topole, wierzby, klon jesionolistny i srebrzysty), 65 cm (kasztanowiec, robinia, platan) albo 50 cm (pozostałe gatunki). Podstawa: ustawa o ochronie przyrody, art. 83f; progi 80 i 65 cm podaje też [muratordom.pl](https://muratordom.pl/cenniki-budowlane/wycinka-drzew-ceny-2026-ile-zaplacisz-w-swojej-okolicy-aa-Ya1d-nu7u-7Tiw.html). Przed wycinką warto to sprawdzić w gminie.

## Jesień – grabienie i wywóz liści (dopisane 17.12.2026)

| Pozycja | Dane ze źródeł | Przyjęte |
|---|---|---|
| Grabienie | Średnio 3 zł/m², od 2 do 4 zł/m² ([cenauslug.pl](https://cenauslug.pl/dom-i-ogrod/grabienie-lisci)). Na wsi 2–3 zł/m² ([cenauslug.pl](https://cenauslug.pl/poradniki/cennik-uslug-pielegnacji-ogrodu-po-sezonie-letnim)). Duże miasta: 3,38–3,69 zł/m² ([muratordom.pl](https://muratordom.pl/cenniki-budowlane/cennik-grabienia-lisci-wrzesien-2025-ile-za-prace-porzadkowe-w-ogrodzie-aa-q3cs-P6iC-spxi.html), wrzesień 2025) | 1,50–3 zł/m². Przemyśl to mniejsze miasto, a przy większych powierzchniach używam dmuchawy |
| Wywóz liści | 15–35 zł za worek 120 l (cenauslug.pl, jw.). 10–20 zł za worek 100 l (muratordom.pl, jw.) | 0,40–0,80 zł/m². Moje przeliczenie: worek 120 l na ok. 30–40 m² |

## Dodatki do trawnika (dopisane 17.12.2026)

| Pozycja | Dane ze źródeł | Przyjęte |
|---|---|---|
| Wertykulacja | Przemyśl: 2,05 zł/m² ([domiporta.pl](https://www.domiporta.pl/cennik-uslug-budowlanych/ogrod/trawnik/wertykulacja-trawnika/)). Podkarpackie: 2,21 zł/m² brutto, do 100 m² ([kb.pl](https://kb.pl/cenniki/uslugi/cena-wertykulacji-i-aeracji-trawnika-za-m2-aktualne-cenniki/)). Polska: 1,50–3,50 zł/m² ([muratordom.pl](https://muratordom.pl/cenniki-budowlane/ceny-wertykulacji-i-aeracji-trawnika-2026-przewodnik-po-zabiegach-pielegnacyjnych-aa-rxYw-zYcF-8pKT.html)) | 1,50–2,50 zł/m². Duże trawniki wychodzą taniej za metr |
| Nawożenie | Nie znalazłem osobnej stawki. Portale piszą, że nawożenie zwykle dolicza się do wertykulacji (muratordom.pl, kb.pl, jw.) | 0,40–0,80 zł/m² razem z nawozem. To moje założenie |

## Zima – odśnieżanie

| Pozycja | Dane ze źródeł | Przyjęte |
|---|---|---|
| Prywatnie (podjazd, chodnik) | 1–4 zł/m² ([muratordom.pl](https://muratordom.pl/cenniki-budowlane/ile-kosztuje-odsniezanie-posesji-ile-kosztuje-godzina-odsniezania-plugiem-ile-za-wywiezienie-sniegu-z-posesji-aa-V9Pe-2qNH-zged.html)). Ręcznie: 5–9 zł/m² ([cenauslug.pl](https://cenauslug.pl/przewodnik/odsniezanie-i-utrzymanie-posesji)) | 2–4 zł/m², co najmniej 100 zł za wyjazd |
| Firmy, wspólnoty, parkingi | Mechanicznie, podjazdy i parkingi: 1,90–2,70 zł/m² ([kb.pl](https://kb.pl/porady/cennik-odsniezania-dachow-chodnikow-i-podjazdow-sprawdz-ceny/), 07.01.2026). Duże place: 2,50–4,50 zł/m² (cenauslug.pl, jw.) | 1,50–2,70 zł/m², co najmniej 200 zł za wyjazd |
| Abonament na sezon | Dom jednorodzinny: 600–1500 zł/mies. za gotowość do przyjazdu po opadach (cenauslug.pl, jw.) | 4 wyjazdy w miesiącu × cena wyjazdu − 15%. Sezon trwa 4 miesiące (XII–III) |

## Wywóz odpadów zielonych

Wywóz z załadunkiem kosztuje ok. 100 zł za 1 m³ (np. 311 zł za 3 m³, [cenauslug.pl](https://cenauslug.pl/dom-i-ogrod/wywoz-odpadow-zielonych)). Przeliczyłem to na usługi według ilości odpadów (moje założenia):

- trawa: ok. 0,1 m³ ze 100 m² → 0,06–0,12 zł/m² (przy traktorku 0,04–0,08 zł/m²),
- żywopłot: ok. 0,03–0,06 m³ z metra → 3–6 zł/mb,
- drzewo: małe 30–50 zł, średnie 60–100 zł, duże 150–250 zł.

## Dojazd

Nie znalazłem wiarygodnej stawki za kilometr w cennikach ogrodników. Przyjąłem 1,50–2,00 zł/km, liczone w obie strony, i tylko poza Przemyślem. Przelicznik „kilometrówki” dla auta powyżej 900 cm³ wynosi 1,15 zł/km. Do tego doliczyłem czas dojazdu.

## Rabaty i minimum (moje założenia)

- Stała opieka w sezonie: 10% taniej.
- Abonament na odśnieżanie: 15% taniej.
- Najmniejsza kwota za wizytę: 120 zł (odśnieżanie ma własne minimum).
- Wyniki są zaokrąglane do 10 zł.
