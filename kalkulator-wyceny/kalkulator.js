/* Kalkulator wyceny – wspólny dla strony głównej i osobnej wersji.
   Ceny są w pliku ceny.js (musi być wczytany wcześniej).
   Na stronie wystarczy: <div class="kalk" id="kalkulator" data-zdjecia="zdjecia/"></div> */

const NAZWY = {
  ranty: 'Koszenie rantów (podkaszarka)',
  kosiarka: 'Koszenie trawnika kosiarką',
  traktorek: 'Koszenie traktorkiem',
  zywoplot: 'Przycinanie żywopłotu',
  drzewa: 'Cięcie drzew',
  wycinka: 'Wycinka drzew (piła spalinowa)',
  liscie: 'Grabienie liści',
  wertykulacja: 'Wertykulacja trawnika',
  nawozenie: 'Nawożenie trawnika',
  odsniezanie: 'Odśnieżanie',
  niski: 'do 1,5 m', sredni: '1,5–2,5 m', wysoki: 'ponad 2,5 m',
  male: 'do 2,5 m', srednie: '2,5–5 m', duze: 'ponad 5 m',
  prywatnie: 'dom (podjazd, chodnik)', firma: 'firma, wspólnota, parking',
};
const OGROD = ['ranty', 'kosiarka', 'traktorek', 'zywoplot', 'drzewa', 'liscie'];
const KOSZENIE = ['ranty', 'kosiarka', 'traktorek'];

const zl = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
const m2f = new Intl.NumberFormat('pl-PL', { useGrouping: true, maximumFractionDigits: 0 });
const kwota = ([a, b]) => (a === b ? `${zl.format(a)} zł` : `${zl.format(a)}–${zl.format(b)} zł`);
const razy = (p, ile) => [p[0] * ile, p[1] * ile];
const dodaj = (p, q) => [p[0] + q[0], p[1] + q[1]];
const zaokraglij = ([a, b]) => {
  const z = CENY.zaokraglenie;
  return [Math.floor(a / z) * z, Math.ceil(b / z) * z];
};
const conajmniej = (p, min) => [Math.max(p[0], min), Math.max(p[1], min)];

/* ================== OBLICZENIA ==================
   d – dane z formularza. Wynik:
   { tryb, pozycje[], glowna:[od,do], glownaEt, pod, wizyta, sezon, ... } albo null */
function policz(d) {
  const dojazd = d.km > 0 ? razy(CENY.dojazdZaKm, d.km * 2) : null;

  if (d.tryb === 'zima') {
    const t = CENY.odsniezanie[d.typ];
    const o = CENY.odsniezanie;
    let wyjazd = conajmniej(razy(t.zaM2, d.plac), t.minimum);
    const pozycje = [{ klucz: 'odsniezanie', nazwa: NAZWY.odsniezanie, opis: `${NAZWY[d.typ]}, ${m2f.format(d.plac)} m²`, cena: wyjazd }];
    if (dojazd) { pozycje.push({ klucz: 'dojazd', nazwa: 'Dojazd', opis: `${d.km} km od Przemyśla`, cena: dojazd }); wyjazd = dodaj(wyjazd, dojazd); }
    wyjazd = zaokraglij(wyjazd);
    if (!d.abonament) return { tryb: 'zima', pozycje, wyjazd, glowna: wyjazd, glownaEt: 'Za jeden wyjazd' };
    const miesiac = zaokraglij(razy(wyjazd, o.wyjazdowWMiesiacu * (1 - o.rabatAbonament)));
    const sezon = razy(miesiac, o.miesiecySezonu);
    return { tryb: 'zima', pozycje, wyjazd, miesiac, sezon, abonament: true, glowna: miesiac, glownaEt: 'Abonament za miesiąc' };
  }

  // ---- Ogród ----
  const stala = d.opieka === 'stala';
  const mnoznik = stala ? 1 - CENY.rabatStalaOpieka : 1;
  const koszen = d.coTydzien ? CENY.tygodniSezonu : Math.round(CENY.tygodniSezonu / 2);
  const coKoszenie = d.coTydzien ? 'co tydzień' : 'co 2 tygodnie';
  const pozycje = [];
  const dodajUsluge = (klucz, opis, cena, wywoz, ileRazy, coIle) => {
    let c = d.wywoz && wywoz ? dodaj(cena, wywoz) : cena;
    pozycje.push({ klucz, nazwa: NAZWY[klucz], opis, cena: razy(c, mnoznik), ileRazy: stala ? ileRazy : 1, coIle });
  };

  if (d.ranty) dodajUsluge('ranty', `${d.rantyMb} m obrzeży`,
    razy(CENY.ranty.zaMetr, d.rantyMb), razy(CENY.ranty.wywozZaMetr, d.rantyMb), koszen, coKoszenie);
  if (d.kosiarka) dodajUsluge('kosiarka', `trawnik ${m2f.format(d.trawnik)} m²`,
    razy(CENY.kosiarka.zaM2, d.trawnik), razy(CENY.kosiarka.wywozZaM2, d.trawnik), koszen, coKoszenie);
  if (d.traktorek) dodajUsluge('traktorek', `teren ${m2f.format(d.teren)} m²`,
    razy(CENY.traktorek.zaM2, d.teren), razy(CENY.traktorek.wywozZaM2, d.teren), koszen, coKoszenie);
  if (d.zywoplot) dodajUsluge('zywoplot', `${d.dlugosc} m, wysokość ${NAZWY[d.wysokosc]}`,
    razy(CENY.zywoplot[d.wysokosc], d.dlugosc), razy(CENY.zywoplot.wywozZaMetr, d.dlugosc), d.zywoplotRazy, `${d.zywoplotRazy}× w roku`);
  if (d.drzewa && d.praca === 'wycinka') dodajUsluge('wycinka', `${d.liczba} szt., ${NAZWY[d.wielkosc]}`,
    razy(CENY.drzewa.wycinka[d.wielkosc], d.liczba), razy(CENY.drzewa.wywozWycinka[d.wielkosc], d.liczba), 1, 'jednorazowo');
  else if (d.drzewa) dodajUsluge('drzewa', `${d.liczba} szt., ${NAZWY[d.wielkosc]}`,
    razy(CENY.drzewa[d.wielkosc], d.liczba), razy(CENY.drzewa.wywozZaDrzewo[d.wielkosc], d.liczba), 1, 'raz w roku');
  if (d.liscie) dodajUsluge('liscie', `${m2f.format(d.liscieM2)} m²`,
    razy(CENY.liscie.zaM2, d.liscieM2), razy(CENY.liscie.wywozZaM2, d.liscieM2), CENY.liscie.razyWSezonie, `${CENY.liscie.razyWSezonie}× jesienią`);
  // Dodatki do trawnika (tylko przy koszeniu kosiarką)
  if (d.kosiarka && d.wertykulacja) dodajUsluge('wertykulacja', `trawnik ${m2f.format(d.trawnik)} m²`,
    razy(CENY.wertykulacja, d.trawnik), null, 1, 'raz w sezonie');
  if (d.kosiarka && d.nawozenie) dodajUsluge('nawozenie', `trawnik ${m2f.format(d.trawnik)} m²`,
    razy(CENY.nawozenie, d.trawnik), null, 1, 'raz w sezonie');
  if (!pozycje.length) return null;

  // Dojazd przy każdej wizycie; wizyt tyle, ile wymaga najczęstsza usługa
  const wizyt = Math.max(...pozycje.map(p => p.ileRazy));
  if (dojazd) pozycje.push({ klucz: 'dojazd', nazwa: 'Dojazd', opis: `${d.km} km od Przemyśla`, cena: dojazd, ileRazy: wizyt, coIle: 'przy każdej wizycie' });

  const wizyta = conajmniej(zaokraglij(pozycje.reduce((s, p) => dodaj(s, p.cena), [0, 0])), CENY.minimumZaWizyte);
  if (!stala) return { tryb: 'ogrod', pozycje, wizyta, glowna: wizyta, glownaEt: 'Za zlecenie' };

  const sezon = conajmniej(zaokraglij(pozycje.reduce((s, p) => dodaj(s, razy(p.cena, p.ileRazy)), [0, 0])), CENY.minimumZaWizyte * wizyt);
  return { tryb: 'ogrod', stala: true, pozycje, wizyta, sezon, wizyt, glowna: sezon, glownaEt: 'Za cały sezon' };
}

/* ================== FORMULARZ ================== */

const kontener = document.getElementById('kalkulator');
if (kontener) uruchomKalkulator(kontener);

function uruchomKalkulator(k) {
  const z = k.dataset.zdjecia || 'zdjecia/';
  const segment = (nazwa, opcje, zaznaczona, etId) => `
    <div class="k-segment" role="radiogroup" aria-labelledby="${etId}">
      ${opcje.map(([v, t]) => `<label><input type="radio" name="${nazwa}" value="${v}"${v === zaznaczona ? ' checked' : ''}><span>${t}</span></label>`).join('')}
    </div>`;
  const suwak = (id, et, min, max, krok, wart, jedn) => `
    <div class="k-suwak">
      <div class="k-suwak-gora"><label for="${id}">${et}</label><output id="${id}-wart" for="${id}"></output></div>
      <input type="range" id="${id}" min="${min}" max="${max}" step="${krok}" value="${wart}" data-jedn="${jedn}">
      <div class="k-zakres" aria-hidden="true"><span>${m2f.format(min)} ${jedn}</span><span>${m2f.format(max)} ${jedn}</span></div>
    </div>`;
  const karta = (nazwa, tytul, zdjecie, zazn) => `
    <label class="k-karta">
      <input type="checkbox" name="${nazwa}"${zazn ? ' checked' : ''}>
      ${/\.webp$/.test(zdjecie) ? `<img src="${z}${zdjecie}" width="480" height="320" alt="" loading="lazy">` : `<span class="k-ikona" aria-hidden="true">${zdjecie}</span>`}
      <span class="k-karta-nazwa">${tytul}</span>
      <span class="k-znacznik" aria-hidden="true"></span>
    </label>`;

  k.innerHTML = `
  <form class="k-form" novalidate>
    <div class="k-pola">
      <div class="k-tryb" role="radiogroup" aria-label="Rodzaj usługi">
        <label><input type="radio" name="tryb" value="ogrod" checked><span>Ogród <small>wiosna–jesień</small></span></label>
        <label><input type="radio" name="tryb" value="zima"><span>Zima <small>odśnieżanie</small></span></label>
      </div>

      <!-- OGRÓD -->
      <fieldset class="k-krok" data-pokaz="ogrod">
        <legend><span class="k-nr" aria-hidden="true">1</span> Co robimy?</legend>
        <p class="k-podp">Możesz zaznaczyć kilka.</p>
        <div class="k-karty">
          ${karta('kosiarka', 'Trawnik kosiarką', 'trawnik-480.webp', true)}
          ${karta('ranty', 'Ranty podkaszarką', 'ogrod-480.webp')}
          ${karta('traktorek', 'Duży teren traktorkiem', 'aleja-480.webp')}
          ${karta('zywoplot', 'Żywopłot', 'zywoplot-480.webp')}
          ${karta('drzewa', 'Drzewa', 'korona-480.webp')}
          ${karta('liscie', 'Liście (jesień)', '🍂')}
        </div>
      </fieldset>

      <fieldset class="k-krok" data-pokaz="ogrod">
        <legend><span class="k-nr" aria-hidden="true">2</span> Jak duże?</legend>
        <p class="k-podp" id="k-brak" hidden>Najpierw zaznacz usługę powyżej.</p>

        <div class="k-grupa" data-pokaz="kosiarka">
          <p class="k-et" id="k-trawnik-et">Trawnik</p>
          ${segment('wielkoscTrawnika', [['mala', 'Mały'], ['srednia', 'Średni']], 'srednia', 'k-trawnik-et')}
          ${suwak('k-trawnik', 'Powierzchnia', 50, 2000, 50, 1000, 'm²')}
          <p class="k-wskazowka" id="k-traktorek-rada" hidden>Przy takim metrażu taniej wyjdzie traktorek.</p>
        </div>
        <div class="k-grupa" data-pokaz="ranty">
          <p class="k-et">Ranty</p>
          ${suwak('k-ranty', 'Długość obrzeży', 10, 500, 10, 80, 'm')}
        </div>
        <div class="k-grupa" data-pokaz="traktorek">
          <p class="k-et">Duży teren</p>
          ${suwak('k-teren', 'Powierzchnia', 1000, 20000, 500, 3000, 'm²')}
        </div>
        <div class="k-grupa" data-pokaz="zywoplot">
          <p class="k-et">Żywopłot</p>
          ${suwak('k-dlugosc', 'Długość', 5, 300, 5, 30, 'm')}
          <p class="k-et" id="k-wys-et">Wysokość</p>
          ${segment('wysokosc', [['niski', 'do 1,5 m'], ['sredni', '1,5–2,5 m'], ['wysoki', 'ponad 2,5 m']], 'niski', 'k-wys-et')}
        </div>
        <div class="k-grupa" data-pokaz="drzewa">
          <p class="k-et" id="k-praca-et">Co z drzewami?</p>
          ${segment('praca', [['ciecie', 'Przycinanie'], ['wycinka', 'Wycinka piłą spalinową']], 'ciecie', 'k-praca-et')}
          <p class="k-podp" data-pokaz="wycinka">Tnę piłą spalinową, także większe drzewa. Przy dużych drzewach najpierw oglądam miejsce. Większe drzewo trzeba zwykle zgłosić w gminie.</p>
          <p class="k-et"><label for="k-liczba">Ile drzew?</label></p>
          <div class="k-licznik">
            <button type="button" data-krok="-1" aria-label="Jedno drzewo mniej">−</button>
            <input type="number" id="k-liczba" min="1" max="50" step="1" value="2" inputmode="numeric">
            <button type="button" data-krok="1" aria-label="Jedno drzewo więcej">+</button>
          </div>
          <p class="k-et" id="k-wiel-et">Wysokość drzewa</p>
          ${segment('wielkosc', [['male', 'do 2,5 m'], ['srednie', '2,5–5 m'], ['duze', 'ponad 5 m']], 'male', 'k-wiel-et')}
        </div>
        <div class="k-grupa" data-pokaz="liscie">
          <p class="k-et">Liście</p>
          ${suwak('k-liscie', 'Powierzchnia do grabienia', 50, 5000, 50, 500, 'm²')}
        </div>
      </fieldset>

      <fieldset class="k-krok" data-pokaz="ogrod">
        <legend><span class="k-nr" aria-hidden="true">3</span> Jak często?</legend>
        <div class="k-opieka">
          <label class="k-opcja"><input type="radio" name="opieka" value="raz" checked><span><b>Jednorazowo</b><small>Jedna wizyta</small></span></label>
          <label class="k-opcja"><input type="radio" name="opieka" value="stala"><span><b>Stała opieka</b><small>Cały sezon, ${CENY.rabatStalaOpieka * 100}% taniej</small></span></label>
        </div>
        <div class="k-grupa" data-pokaz="stala koszenie">
          <p class="k-et" id="k-kosz-et">Koszenie</p>
          ${segment('koszenieCo', [['tydzien', 'Co tydzień'], ['2tyg', 'Co 2 tygodnie']], '2tyg', 'k-kosz-et')}
        </div>
        <div class="k-grupa" data-pokaz="stala zywoplot">
          <p class="k-et" id="k-zyw-et">Żywopłot</p>
          ${segment('zywoplotRazy', [['1', '1× w roku'], ['2', '2× w roku'], ['3', '3× w roku']], '2', 'k-zyw-et')}
        </div>
        <p class="k-podp" data-pokaz="stala drzewa">Drzewa tnę raz w roku, wycinkę robię jednorazowo.</p>
        <p class="k-podp" data-pokaz="stala liscie">Liście grabię ${CENY.liscie.razyWSezonie} razy jesienią.</p>
      </fieldset>

      <!-- ZIMA -->
      <fieldset class="k-krok" data-pokaz="zima">
        <legend><span class="k-nr" aria-hidden="true">1</span> Gdzie odśnieżamy?</legend>
        <div class="k-opieka">
          <label class="k-opcja"><input type="radio" name="typ" value="prywatnie" checked><span><b>Dom</b><small>Podjazd, chodnik, schody</small></span></label>
          <label class="k-opcja"><input type="radio" name="typ" value="firma"><span><b>Firma, parking</b><small>Także wspólnoty</small></span></label>
        </div>
        ${suwak('k-plac', 'Powierzchnia do odśnieżenia', 20, 5000, 10, 100, 'm²')}
      </fieldset>

      <fieldset class="k-krok" data-pokaz="zima">
        <legend><span class="k-nr" aria-hidden="true">2</span> Jak często?</legend>
        <div class="k-opieka">
          <label class="k-opcja"><input type="radio" name="zimaOpieka" value="raz" checked><span><b>Jednorazowo</b><small>Jeden wyjazd po opadach</small></span></label>
          <label class="k-opcja"><input type="radio" name="zimaOpieka" value="abonament"><span><b>Abonament</b><small>Cały sezon, ${CENY.odsniezanie.rabatAbonament * 100}% taniej</small></span></label>
        </div>
        <p class="k-podp" data-pokaz="abonament">Przyjeżdżam sam po każdym opadzie, od grudnia do marca. Płacisz co miesiąc.</p>
      </fieldset>

      <!-- WSPÓLNE -->
      <fieldset class="k-krok">
        <legend><span class="k-nr" aria-hidden="true" id="k-nr-dodatki">4</span> Dodatki</legend>
        <label class="k-przelacznik" data-pokaz="ogrod">
          <input type="checkbox" name="wywoz" checked>
          <span class="k-suwaczek" aria-hidden="true"></span>
          <span>Wywóz gałęzi, trawy i liści</span>
        </label>
        <div class="k-grupa k-dodatki-trawnik" data-pokaz="ogrod kosiarka">
          <p class="k-et">Do trawnika</p>
          <label class="k-przelacznik">
            <input type="checkbox" name="wertykulacja">
            <span class="k-suwaczek" aria-hidden="true"></span>
            <span>Wertykulacja <small>(przeczesanie i usunięcie mchu)</small></span>
          </label>
          <label class="k-przelacznik">
            <input type="checkbox" name="nawozenie">
            <span class="k-suwaczek" aria-hidden="true"></span>
            <span>Nawożenie <small>(razem z nawozem)</small></span>
          </label>
        </div>
        <div class="k-pole">
          <label class="k-et" for="k-km">Dojazd spoza Przemyśla</label>
          <span class="k-wpis"><input type="number" id="k-km" min="0" max="60" step="1" value="0" inputmode="numeric" aria-describedby="k-km-opis"><span class="k-jedn">km</span></span>
          <small id="k-km-opis">W jedną stronę. W Przemyślu wpisz 0.</small>
        </div>
      </fieldset>
    </div>

    <aside class="k-wynik" id="k-wynik" aria-labelledby="k-wynik-et">
      <p class="k-wynik-et" id="k-wynik-et">Za zlecenie</p>
      <p class="k-kwota" id="k-kwota" aria-live="polite" aria-atomic="true">–</p>
      <p class="k-kwota-pod" id="k-kwota-pod"></p>
      <ul class="k-rozpiska" id="k-rozpiska"></ul>
      <p class="k-uwaga">To wycena orientacyjna. Dokładną cenę podam po obejrzeniu miejsca.</p>
      <a class="k-przycisk" id="k-wyslij" href="mailto:${EMAIL}">Wyślij zapytanie</a>
      <p class="k-mail-info">Otworzy się Twoja poczta z gotową treścią.</p>
    </aside>
  </form>
  <a class="k-pasek" id="k-pasek" href="#k-wynik" aria-hidden="true" tabindex="-1">
    <span id="k-pasek-et">Za zlecenie</span><strong id="k-pasek-kwota">–</strong>
  </a>`;

  const form = k.querySelector('form');
  const $ = id => document.getElementById(id);

  // Domyślna zakładka: z adresu (?tryb=ogrod / ?tryb=zima), z atrybutu data-tryb, a bez nich według miesiąca (XII–III zima)
  const miesiac = new Date().getMonth() + 1;
  const zUrl = new URLSearchParams(location.search).get('tryb');
  const startTryb = ['ogrod', 'zima'].includes(zUrl) ? zUrl : k.dataset.tryb || (miesiac === 12 || miesiac <= 3 ? 'zima' : 'ogrod');
  form.querySelector(`input[name="tryb"][value="${startTryb}"]`).checked = true;
  const trawnik = $('k-trawnik');

  // Trawnik: szybki wybór Mały/Średni ↔ suwak
  const ustawWielkosc = m2 => {
    const klucz = Object.keys(TRAWNIK).find(x => m2 <= TRAWNIK[x].doM2);
    const r = form.querySelector(`input[name="wielkoscTrawnika"][value="${klucz}"]`);
    if (r) r.checked = true;
  };
  form.querySelectorAll('input[name="wielkoscTrawnika"]').forEach(r =>
    r.addEventListener('change', () => { trawnik.value = TRAWNIK[r.value].m2; odswiez(); }));
  trawnik.addEventListener('input', () => ustawWielkosc(Number(trawnik.value)));

  // Zima: zmiana typu ustawia typową powierzchnię
  form.querySelectorAll('input[name="typ"]').forEach(r => r.addEventListener('change', () => {
    $('k-plac').value = r.value === 'firma' ? 800 : 100; odswiez();
  }));

  // Licznik drzew
  form.querySelectorAll('[data-krok]').forEach(b => b.addEventListener('click', () => {
    const p = $('k-liczba');
    p.value = Math.min(Math.max(Math.round(Number(p.value) || 1) + Number(b.dataset.krok), 1), 50);
    odswiez();
  }));

  const liczba = pole => {
    const v = Math.round(parseFloat(String(pole.value).replace(',', '.')));
    return isFinite(v) ? Math.min(Math.max(v, Number(pole.min)), Number(pole.max)) : Number(pole.min);
  };

  function dane() {
    const f = new FormData(form);
    const d = {
      tryb: f.get('tryb'),
      trawnik: Number(trawnik.value), rantyMb: Number($('k-ranty').value), teren: Number($('k-teren').value),
      dlugosc: Number($('k-dlugosc').value), wysokosc: f.get('wysokosc'),
      liczba: liczba($('k-liczba')), wielkosc: f.get('wielkosc'), praca: f.get('praca'),
      liscieM2: Number($('k-liscie').value), wertykulacja: f.has('wertykulacja'), nawozenie: f.has('nawozenie'),
      opieka: f.get('opieka'), coTydzien: f.get('koszenieCo') === 'tydzien', zywoplotRazy: Number(f.get('zywoplotRazy')),
      wywoz: f.has('wywoz'), km: liczba($('k-km')),
      typ: f.get('typ'), plac: Number($('k-plac').value), abonament: f.get('zimaOpieka') === 'abonament',
    };
    for (const u of OGROD) d[u] = f.has(u);
    return d;
  }

  const widoczne = (d, warunek) => warunek.split(' ').every(w =>
    w === 'ogrod' || w === 'zima' ? d.tryb === w
    : w === 'stala' ? d.opieka === 'stala'
    : w === 'abonament' ? d.abonament
    : w === 'wycinka' ? d.drzewa && d.praca === 'wycinka'
    : w === 'koszenie' ? KOSZENIE.some(u => d[u])
    : d[w]);

  function odswiez() {
    const d = dane();
    form.querySelectorAll('[data-pokaz]').forEach(el => { el.hidden = !widoczne(d, el.dataset.pokaz); });
    $('k-brak').hidden = OGROD.some(u => d[u]);
    $('k-traktorek-rada').hidden = d.trawnik < TRAKTOREK_OD_M2;
    $('k-nr-dodatki').textContent = d.tryb === 'zima' ? '3' : '4';
    form.querySelectorAll('input[type="range"]').forEach(s => {
      $(s.id + '-wart').textContent = `${m2f.format(Number(s.value))} ${s.dataset.jedn}`;
      s.style.setProperty('--pos', `${((s.value - s.min) / (s.max - s.min)) * 100}%`);
    });

    const w = policz(d);
    const wynik = $('k-wynik');
    const wyslij = $('k-wyslij');
    wynik.classList.toggle('pusty', !w);

    if (!w) {
      $('k-wynik-et').textContent = 'Twoja wycena';
      $('k-kwota').textContent = 'Zaznacz usługę';
      $('k-kwota-pod').textContent = '';
      $('k-rozpiska').replaceChildren();
      $('k-pasek-kwota').textContent = '–';
      wyslij.setAttribute('aria-disabled', 'true');
      wyslij.href = `mailto:${EMAIL}`;
      return;
    }
    wyslij.removeAttribute('aria-disabled');

    let pod;
    if (w.tryb === 'zima') {
      pod = w.abonament
        ? `Cały sezon (${CENY.odsniezanie.miesiecySezonu} mies.): ${kwota(w.sezon)}. Liczę ${CENY.odsniezanie.wyjazdowWMiesiacu} wyjazdy w miesiącu, pojedynczy wyjazd: ${kwota(w.wyjazd)}.`
        : 'Jeden wyjazd po opadach, z dojazdem.';
    } else {
      pod = w.stala
        ? `Wizyt w sezonie: ${w.wizyt}. Jedna wizyta: ${kwota(w.wizyta)}. Rabat ${CENY.rabatStalaOpieka * 100}% już w cenie.`
        : 'Jednorazowo, z dojazdem i dodatkami.';
    }
    $('k-wynik-et').textContent = w.glownaEt;
    $('k-kwota').textContent = kwota(w.glowna);
    $('k-kwota-pod').textContent = pod;
    $('k-pasek-et').textContent = w.glownaEt;
    $('k-pasek-kwota').textContent = kwota(w.glowna);

    const naRaz = w.stala ? ' / raz' : (w.tryb === 'zima' ? ' / wyjazd' : '');
    $('k-rozpiska').replaceChildren(...w.pozycje.map(p => {
      const li = document.createElement('li');
      const lewo = document.createElement('span');
      const b = document.createElement('b');
      const s = document.createElement('small');
      const prawo = document.createElement('span');
      b.textContent = p.nazwa;
      s.textContent = w.stala ? `${p.opis} · ${p.coIle}` : p.opis;
      prawo.textContent = kwota(zaokraglij(p.cena)) + naRaz;
      lewo.append(b, s);
      li.append(lewo, prawo);
      return li;
    }));

    // Treść maila
    const uslugi = w.pozycje.filter(p => p.klucz !== 'dojazd');
    const linie = ['Dzień dobry,', '', 'proszę o wycenę:'];
    for (const p of uslugi) linie.push(`- ${p.nazwa}: ${p.opis}${w.stala ? ', ' + p.coIle : ''}`);
    if (w.tryb === 'zima') {
      linie.push(`- Rodzaj: ${w.abonament ? 'abonament na sezon' : 'jednorazowy wyjazd'}`,
        `- Wycena z kalkulatora: ${w.abonament ? kwota(w.miesiac) + ' za miesiąc, ' + kwota(w.sezon) + ' za sezon' : kwota(w.wyjazd) + ' za wyjazd'} (orientacyjnie)`);
    } else {
      linie.push(`- Rodzaj: ${w.stala ? 'stała opieka w sezonie' : 'zlecenie jednorazowe'}`,
        `- Wywóz odpadów: ${d.wywoz ? 'tak' : 'nie'}`,
        `- Wycena z kalkulatora: ${w.stala ? kwota(w.sezon) + ' za sezon, ' + kwota(w.wizyta) + ' za wizytę' : kwota(w.wizyta)} (orientacyjnie)`);
    }
    linie.push(`- Miejsce: ${d.km > 0 ? d.km + ' km od Przemyśla' : 'Przemyśl'}`, '', 'Adres: ', 'Telefon: ', 'Kiedy pasuje: ');
    const temat = 'Zapytanie o wycenę – ' + uslugi.map(p => p.nazwa.toLowerCase()).join(', ');
    wyslij.href = `mailto:${EMAIL}?subject=${encodeURIComponent(temat)}&body=${encodeURIComponent(linie.join('\n'))}`;
  }

  $('k-wyslij').addEventListener('click', e => {
    if (e.currentTarget.getAttribute('aria-disabled')) {
      e.preventDefault();
      form.querySelector('input[name="kosiarka"]').focus();
    }
  });
  form.addEventListener('input', odswiez);
  form.addEventListener('change', odswiez);
  form.addEventListener('submit', e => e.preventDefault());

  // Telefon: pasek z kwotą, gdy kalkulator jest na ekranie, a wynik jeszcze niżej
  const pasek = $('k-pasek');
  if ('IntersectionObserver' in window) {
    let formWidac = false, wynikPonizej = false;
    const ustaw = () => pasek.classList.toggle('widoczny', formWidac && wynikPonizej);
    new IntersectionObserver(([e]) => { formWidac = e.isIntersecting; ustaw(); }).observe(form.querySelector('.k-pola'));
    new IntersectionObserver(([e]) => { wynikPonizej = !e.isIntersecting && e.boundingClientRect.top > 0; ustaw(); }).observe($('k-wynik'));
  }

  ustawWielkosc(Number(trawnik.value));
  odswiez();
}
