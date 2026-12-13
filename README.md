# ⚽ GolZona – rezervacija nogometnih igrišč in organizacija tekem

GolZona je spletna aplikacija, v kateri rekreativni nogometaši poiščejo prosto nogometno igrišče,
rezervirajo termin in se pridružijo odprtim tekmam drugih igralcev. Upravljavci igrišč in
administratorji prek aplikacije upravljajo igrišča, cenike in rezervacije.

> Trenutna različica vsebuje **samo čelni del (frontend)** v Angularju. Zaledni del (Node.js),
> podatkovna baza in prava prijava so načrtovani za nadaljnji razvoj.

---

## 1. Problem, ki ga aplikacija rešuje

- Iskanje prostega termina zahteva klicanje več športnih objektov.
- Ekipe se težko zberejo – pogosto manjka nekaj igralcev.
- Upravljavci igrišč rezervacije vodijo ročno (zvezek, Excel), kar vodi do dvojnih rezervacij.

GolZona vse to združi na enem mestu: pregled igrišč, prosti termini, spletna rezervacija in odprte tekme.

## 2. Ciljna skupina

- rekreativni nogometaši (dijaki, študenti, zaposleni), ki igrajo mali nogomet ali futsal,
- organizatorji tedenskih tekem in manjših turnirjev,
- upravljavci športnih objektov z nogometnimi igrišči.

## 3. Načrtovane funkcionalnosti

| # | Funkcionalnost | Opis | Stanje |
|---|----------------|------|--------|
| 1 | Registracija, prijava, odjava | Ustvarjanje računa in prijava z e-pošto in geslom | deluje začasno v brskalniku (localStorage), strežnik načrtovan |
| 2 | Pregled in filtriranje igrišč | Iskanje po imenu, mestu, datumu; kartice igrišč | UI izdelan |
| 3 | Podrobnosti igrišča | Opis, oprema, prosti termini, cenik, ocene | UI izdelan |
| 4 | Rezervacija termina | Izbira datuma, ure, trajanja; izračun cene; potrditev s povzetkom | deluje (brez shranjevanja na strežnik) |
| 5 | Odprte tekme | Ustvarjanje javne tekme in pridružitev tekmi | UI izdelan |
| 6 | Uporabniški profil | Moje rezervacije, pridružene tekme, nastavitve | UI izdelan |
| 7 | Administracija | Statistika, tabela rezervacij, dodajanje igrišč, uporabniki | UI izdelan |
| 8 | Informacijske strani | O nas, kontakt, pogosta vprašanja | UI izdelan |
| 9 | Ocenjevanje igrišč | Uporabnik po tekmi oceni igrišče | načrtovano |
| 10 | Obvestila po e-pošti | Potrditev rezervacije, opomnik pred tekmo | načrtovano |

## 4. Uporabniške vloge in pravice

| Pravica | Gost | Uporabnik (igralec) | Upravljavec igrišča | Administrator |
|---------|:----:|:-------------------:|:-------------------:|:-------------:|
| Ogled igrišč, tekem, informacij | ✔ | ✔ | ✔ | ✔ |
| Registracija / prijava | ✔ | – | – | – |
| Rezervacija termina | – | ✔ | ✔ | ✔ |
| Ustvarjanje in pridružitev tekmi | – | ✔ | ✔ | ✔ |
| Urejanje lastnega profila | – | ✔ | ✔ | ✔ |
| Urejanje svojega igrišča in cenika | – | – | ✔ | ✔ |
| Potrjevanje rezervacij na svojem igrišču | – | – | ✔ | ✔ |
| Upravljanje vseh uporabnikov in vlog | – | – | – | ✔ |
| Dodajanje / brisanje igrišč, statistika | – | – | – | ✔ |

## 5. Podatkovni model (načrt)

```
UPORABNIK (id, ime, priimek, email, geslo_hash, telefon, mesto, polozaj, nivo, vloga, datum_registracije)
IGRISCE   (id, ime, naslov, mesto, podlaga, velikost, cena_na_uro, opis, odpiralni_cas, upravljavec_id → UPORABNIK)
OPREMA    (id, naziv)                         -- parkirišče, tuši, garderobe, razsvetljava ...
IGRISCE_OPREMA (igrisce_id → IGRISCE, oprema_id → OPREMA)
REZERVACIJA (id, uporabnik_id → UPORABNIK, igrisce_id → IGRISCE, datum, zacetek, trajanje_min, cena, stanje, opomba)
TEKMA     (id, naziv, rezervacija_id → REZERVACIJA, organizator_id → UPORABNIK, nivo, max_igralcev, javna)
UDELEZBA  (tekma_id → TEKMA, uporabnik_id → UPORABNIK, datum_prijave)
OCENA     (id, uporabnik_id → UPORABNIK, igrisce_id → IGRISCE, ocena 1–5, komentar, datum)
SPOROCILO (id, ime, email, zadeva, besedilo, datum)   -- kontaktni obrazec
```

Povezave:
- en **uporabnik** ima več **rezervacij** (1 : N),
- eno **igrišče** ima več **rezervacij** in več **ocen** (1 : N),
- ena **rezervacija** ima lahko eno javno **tekmo** (1 : 1),
- **tekma** ↔ **uporabnik** je povezava M : N prek tabele **UDELEZBA**,
- **igrišče** ↔ **oprema** je povezava M : N prek tabele **IGRISCE_OPREMA**,
- upravljavec igrišča je **uporabnik** z vlogo `upravljavec` (1 : N do igrišč).

Vloge: `uporabnik`, `upravljavec`, `administrator`.

## 6. Angular komponente

### Hierarhija

```
AppComponent (app-root)
├── HeaderComponent (app-header)            – glava, navigacija, uporabniški meni
├── <router-outlet>
│   ├── HomeComponent                       – domača stran
│   │   ├── StatCardComponent ×4
│   │   ├── FeatureCardComponent ×3
│   │   ├── PitchCardComponent ×3
│   │   └── MatchCardComponent ×3
│   ├── PitchesComponent                    – seznam igrišč
│   │   ├── PageHeaderComponent
│   │   ├── SearchFilterComponent
│   │   └── PitchCardComponent ×6
│   ├── PitchDetailComponent                – podrobnosti igrišča
│   │   ├── PageHeaderComponent
│   │   └── ReservationFormComponent
│   ├── MatchesComponent                    – odprte tekme
│   │   ├── PageHeaderComponent
│   │   ├── SearchFilterComponent
│   │   └── MatchCardComponent ×6
│   ├── LoginComponent                      – prijava
│   ├── RegisterComponent                   – registracija
│   ├── ProfileComponent                    – profil uporabnika
│   │   ├── PageHeaderComponent
│   │   ├── StatCardComponent ×3
│   │   └── MatchCardComponent ×4
│   ├── AdminComponent                      – administracija
│   │   ├── PageHeaderComponent
│   │   ├── StatCardComponent ×4
│   │   └── PitchCardComponent ×3
│   ├── AboutComponent                      – o nas
│   │   ├── PageHeaderComponent
│   │   └── FeatureCardComponent ×3
│   └── ContactComponent                    – kontakt + pogosta vprašanja
│       └── PageHeaderComponent
└── FooterComponent (app-footer)            – noga
```

### Seznam komponent

| Komponenta | Mapa | Namen | Večkratna uporaba |
|------------|------|-------|-------------------|
| `HeaderComponent` | `layout/header` | Logotip, navigacija, meni za mobilne naprave, uporabniški meni | v `AppComponent` |
| `FooterComponent` | `layout/footer` | Noga s povezavami in kontakti | v `AppComponent` |
| `PageHeaderComponent` | `shared/page-header` | Naslovni pas strani (naslov, podnaslov, ikona) | **7 strani** |
| `PitchCardComponent` | `shared/pitch-card` | Kartica igrišča | domov, igrišča, admin |
| `MatchCardComponent` | `shared/match-card` | Kartica tekme z zasedenostjo | domov, tekme, profil |
| `StatCardComponent` | `shared/stat-card` | Številka s statistiko | domov, profil, admin |
| `FeatureCardComponent` | `shared/feature-card` | Opis funkcionalnosti / vrednote | domov, o nas |
| `SearchFilterComponent` | `shared/search-filter` | Iskanje in filtri | igrišča, tekme |
| `ReservationFormComponent` | `shared/reservation-form` | Obrazec za rezervacijo | podrobnosti igrišča |
| `HomeComponent` | `pages/home` | Domača stran | – |
| `PitchesComponent` | `pages/pitches` | Seznam igrišč | – |
| `PitchDetailComponent` | `pages/pitch-detail` | Podrobnosti igrišča in rezervacija | – |
| `MatchesComponent` | `pages/matches` | Odprte tekme | – |
| `LoginComponent` | `pages/login` | Obrazec za prijavo | – |
| `RegisterComponent` | `pages/register` | Obrazec za registracijo | – |
| `ProfileComponent` | `pages/profile` | Profil igralca | – |
| `AdminComponent` | `pages/admin` | Nadzorna plošča administratorja | – |
| `AboutComponent` | `pages/about` | O aplikaciji in vlogah | – |
| `ContactComponent` | `pages/contact` | Kontaktni obrazec, pogosta vprašanja | – |

Skupne komponente sprejemajo podatke prek `input()` (npr. `<app-pitch-card name="..." [price]="45">`),
zato je ista komponenta prikazana z različno vsebino. Zanke `@for` / `*ngFor` še niso uporabljene –
podatki bodo dinamični, ko bo dodan zaledni del.

### Poti (routing)

| Pot | Stran |
|-----|-------|
| `/` | Domov |
| `/igrisca` | Seznam igrišč |
| `/igrisca/:id` | Podrobnosti igrišča |
| `/tekme` | Odprte tekme |
| `/prijava` | Prijava |
| `/registracija` | Registracija |
| `/profil` | Moj profil |
| `/admin` | Administracija |
| `/o-nas` | O nas |
| `/kontakt` | Kontakt |

## 7. Uporabljene tehnologije in knjižnice

- **Angular 20** (samostojne komponente, signal `input()`, Angular Router)
- **Angular Material** – uporabljene komponente:
  `MatToolbar`, `MatButton`, `MatMenu`, `MatCard`, `MatFormField` + `MatInput`, `MatSelect`,
  `MatCheckbox`, `MatTabs`, `MatTable`, `MatChips`, `MatProgressBar`, `MatExpansionPanel`, `MatDivider`
- **Font Awesome** (`@fortawesome/angular-fontawesome`) – ikone se uvozijo v TypeScript datoteki
  komponente in prikažejo z `<fa-icon [icon]="faFutbol">`. Uporabljene ikone med drugim:
  `faFutbol`, `faCalendarCheck`, `faLocationDot`, `faUsers`, `faUser`, `faTrophy`, `faRightToBracket`,
  `faUserPlus`, `faShieldHalved`, `faMagnifyingGlass`, `faEnvelope`, `faPhone`, `faClock`, `faStar`, `faEuroSign`
- HTML, CSS (CSS spremenljivke, Grid, Flexbox, media queries), SCSS za temo Material
- Načrtovano: **Node.js + Express** (REST API), **MySQL / PostgreSQL** ali **MongoDB**, JWT avtentikacija

## 8. Namestitev in zagon

Potrebuješ **Node.js** (različica 20.19 ali novejša, priporočeno LTS) – https://nodejs.org

```bash
# 1. v mapi projekta namesti odvisnosti (ustvari mapo node_modules)
npm install

# 2. zaženi razvojni strežnik
npm start
```

Angular CLI je že med odvisnostmi projekta, zato ga ni treba nameščati globalno.

Aplikacija se odpre na **http://localhost:4200**.

Prevajanje za produkcijo: `npm run build` (rezultat v mapi `dist/`).

## 9. Struktura projekta

```
src/
├── index.html
├── main.ts
├── styles.scss                 – globalni slogi + tema Angular Material
└── app/
    ├── app.component.*         – korenska komponenta
    ├── app.config.ts           – ponudniki (router, animacije)
    ├── app.routes.ts           – poti
    ├── layout/                 – glava in noga
    ├── shared/                 – večkratno uporabne komponente
    └── pages/                  – strani (prikazi)
```

## 10. Tedenski dnevnik napredka

> Dopolni s svojimi datumi in opažanji.

### 1. teden – Načrtovanje
- **Načrtovano:** izbira ideje, opis namena, vloge, podatkovni model, osnutki zaslonov, seznam komponent, Trello, Angular projekt.
- **Izdelano:** ideja GolZona, opis problema in ciljne skupine, podatkovni model, hierarhija komponent, osnutki zaslonov, nova Angular aplikacija, README.md.
- **Težave:** odločitev, koliko vlog potrebujemo (izbrane 3: uporabnik, upravljavec, administrator).
- **Naslednji korak:** izdelava komponent.

### 2. teden – Osnovna struktura
- **Načrtovano:** ustvarjanje komponent z Angular CLI, glava, navigacija, noga, osnovni prikazi.
- **Izdelano:** `header`, `footer`, strani `home`, `pitches`, `matches`, `about`, `contact`, poti v `app.routes.ts`.
- **Težave:** razumevanje, kako se komponenta vključi v drugo (import v `imports` + selektor v HTML).
- **Naslednji korak:** obrazci in kartice.

### 3. teden – Razširitev UI
- **Načrtovano:** obrazci za prijavo/registracijo, kartice, podrobnosti.
- **Izdelano:** `login`, `register`, `pitch-detail`, `profile`, `admin`, kartice igrišč in tekem, barvna shema, odzivnost.
- **Težave:** postavitev mreže kartic na mobilnem zaslonu (rešeno z `grid-template-columns: repeat(auto-fill, minmax(...))`).
- **Naslednji korak:** odstranitev podvajanja.

### 4. teden – Ponovna uporaba komponent
- **Načrtovano:** pregled strukture, skupne komponente, manj podvajanja.
- **Izdelano:** `page-header`, `stat-card`, `feature-card`, `search-filter`, `reservation-form`; dodani `input()` parametri; skupni slogi za prijavo/registracijo v `styles.scss`.
- **Težave:** –
- **Naslednji korak:** Angular Material in Font Awesome.

### 5. teden – Angular Material in Font Awesome
- **Načrtovano:** namestitev knjižnic, vsaj 4 Material komponente, vsaj 5 ikon.
- **Izdelano:** `ng add @angular/material`, tema v `styles.scss`, 13 vrst Material komponent; `@fortawesome/angular-fontawesome` z ikonami, uvoženimi v TypeScript.
- **Težave:** usklajevanje različic paketov Font Awesome z Angularjem.
- **Naslednji korak:** testiranje in oddaja.

### 6. teden – Zaključek
- **Načrtovano:** preverjanje zagona, mobilnega prikaza, README, posnetki zaslona, predstavitev.
- **Izdelano:** preverjen zagon in `npm run build` brez napak; delujoča začasna registracija/prijava/odjava (`AuthService`), potrditev rezervacije s povzetkom, pridružitev tekmi s potrditvijo; popravljena mreža kartic (3/2/1 stolpec) in odmiki na mobilnem zaslonu; posnetki zaslona (računalnik + mobilni) in osnutki v mapi `docs/`.
- **Težave:** na telefonu se je vsebina dotikala roba zaslona (razred `.section` je povozil odmike `.container`) – popravljeno; cena se je izpisala dvakrat z znakom € – popravljeno.

## 12. Osnutki in posnetki zaslona

- Osnutki zaslonov (wireframe): [`docs/osnutki/`](docs/osnutki/)
- Posnetki končne aplikacije: [`docs/posnetki/racunalnik/`](docs/posnetki/racunalnik/) in [`docs/posnetki/mobilni/`](docs/posnetki/mobilni/)
- Načrt dela: [`docs/NACRT-DELA.md`](docs/NACRT-DELA.md)

| Domača stran | Seznam igrišč |
|---|---|
| ![Domov](docs/posnetki/racunalnik/01-domov.png) | ![Igrišča](docs/posnetki/racunalnik/02-igrisca.png) |
| **Podrobnosti in rezervacija** | **Mobilni pogled – tekme** |
| ![Podrobnosti](docs/posnetki/racunalnik/03-podrobnosti-igrisca.png) | ![Mobilni](docs/posnetki/mobilni/04-tekme.png) |

## 11. Še neimplementirano in nadaljnji razvoj

> **Začasna rešitev:** `AuthService` (`src/app/services/auth.service.ts`) registrirane uporabnike
> in prijavo shranjuje v `localStorage` brskalnika. To je samo za predstavitev čelnega dela in ni varno
> (gesla niso zgoščena). Ob dodajanju zalednega dela se ta servis zamenja s klici REST API-ja.

- **Zaledni del:** Node.js + Express REST API (`/api/auth`, `/api/igrisca`, `/api/rezervacije`, `/api/tekme`, `/api/uporabniki`).
- **Podatkovna baza:** tabele po modelu iz poglavja 5.
- **Avtentikacija:** registracija in prijava z zgoščenim geslom (bcrypt) in JWT žetonom.
- **Avtorizacija:** Angular route guard za `/profil` (prijavljen uporabnik) in `/admin` (samo administrator); preverjanje vloge tudi na strežniku.
- **Dinamični podatki:** Angular servisi (`HttpClient`), zanke `@for`, pogoji `@if` namesto statične vsebine.
- **Obrazci:** Reactive Forms z validacijo.
- **Rezervacije:** preverjanje zasedenosti termina, preklic, e-poštna potrditev.
- **Tekme:** dejanska pridružitev, seznam igralcev, obvestila.
- **Spletno plačilo** in **ocenjevanje igrišč**.
