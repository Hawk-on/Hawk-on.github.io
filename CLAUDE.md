# Prosjektkontekst: Portefølje og blogg

## Om nettstaden
Personleg nettstad for Håkon Hole Lønning, med CV på rota og blogg under `/blog/`.
Dei to låg tidlegare i kvart sitt repo (`Hawk-on/hawk-on.github.io` og `Hawk-on/Blog`)
og vart slåtte saman i august 2026 for å dele designsystem, layout og byggjesteg.

**Standardspråk:** Nynorsk med kløyvd infinitiv. Alle artiklar i repoet er skrivne på
nynorsk fyrst.

**Engelsk kjem som omsetjing, ikkje som eige innlegg.** Ein artikkel som skal nå ut
vidare, får ein engelsk tvilling under `src/content/blog/en/`. Sjå «Tospråklege
artiklar». Fagomgrep innan IT skal stå på engelsk i den nynorske teksten der ei
omsetjing ville vere meir tvitydig enn originalen; det er noko anna enn å skrive heile
artikkelen på engelsk.

## Teknisk stack
- **Framework:** Astro 7.x (Content Layer API)
- **UI:** Statisk HTML + React 19 Islands
- **i18n:** Nano Stores — gjeld berre CV-delen. Artiklar brukar ikkje Nano Stores;
  dei ligg som to filer. Sjå «Tospråklege artiklar».
- **Søk:** Pagefind (statisk indeksering, køyrer over heile `dist`)
- **Kommentarar:** Giscus (React Island med dynamisk tema)
- **Deploy:** GitHub Pages via GitHub Actions (Node 22.23.4+), push til `master`

## Struktur

```
src/
├── content/blog/*.md          Blogginnlegg på nynorsk
├── content/blog/en/*.md       Engelske omsetjingar av dei same artiklane
├── content.config.ts          Schema for innhaldssamlinga
├── layouts/
│   ├── Grunnoppsett.astro     Delt skal for heile nettstaden
│   └── Artikkel.astro         Artikkellayout
├── pages/
│   ├── index.astro            CV
│   ├── om.astro               Om-side
│   ├── personvern.astro       Personvernerklæring
│   ├── 404.astro              Feilside
│   ├── siste-innlegg.json.ts  JSON-endepunkt CV-en hentar siste innlegg frå
│   ├── blog/
│   │   ├── index.astro        Innleggslista
│   │   ├── [...slug].astro    Artikkelruta. Rest-parameter, så `en/<slug>` fungerer
│   │   ├── tag/[tag].astro    Tag-sider og redirect-stubbar for gamle rå-taggar
│   │   └── rss.xml.ts         Rute til feeden i `utils/feed.ts`. Nynorsk; engelske artiklar er haldne utanfor
│   └── Blog/                  Redirect-stubbar frå den gamle stien (stor B)
├── components/                Delte + seksjonsspesifikke islands
│   ├── ArtikkelKort/          Kortet i alle artikkellister, og tag-lenkjene
│   └── Omdirigering.astro     Redirect-stubben, brukt av `Blog/` og gamle taggar
├── scripts/kjeldesystem.ts    Kjeldemerke og førehandsvising i artiklane
├── utils/
│   ├── rutar.ts               BLOGG_BASE — bruk denne, ikkje BASE_URL. Òg erBloggSti
│   ├── innlegg.ts             hentInnlegg: filter på utkast og språk, nyaste fyrst
│   ├── feed.ts                RSS-feeden, delt av `/blog/` og `/Blog/`
│   ├── tema.ts                erMorktTema
│   ├── kjeldefargar.ts        Fargane på kvalitetsskalaen A–D
│   ├── taggar.ts              Normalisering av taggar
│   ├── tekst.ts               reknaUtLesetid
│   └── dato.ts                formaterDato
└── styles/global.css          Éi fil: designtoken, skal, CV-stilar, bloggstilar

scripts/
├── sjekk-artiklar.mjs         Artikkelkontroll (npm run sjekk)
├── kjelder.mjs                Omnummerering av kjelder (npm run kjelder)
├── kjelder-lib.mjs            Lesing av kjeldelista, delt av dei to over
├── kjende-avvik.json          Grunnlinja for skrallen
└── csp-hashar.mjs             Byter 'unsafe-inline' mot hashar etter bygget

.claude/skills/kjeldeartikkel/ Metoden for research og skriving
.claude/agents/kjeldegranskar.md Kontrollerer påstandar mot kjeldene før PR
```

## Fallgruver etter samanslåinga

- **`import.meta.env.BASE_URL` er tom streng.** Bloggen hadde `base: '/Blog'` før; no finst ingen base. Bruk `BLOGG_BASE` frå `src/utils/rutar.ts`.
- **Skal-laget** (`.container`, `.nettstad-*`, `.meny-bryter`, `.tema-bryter`) kjem frå CV-delen og er med vilje ikkje duplisert i bloggseksjonen av `global.css`.
- **Header er rutemedviten.** `aktuellSti` avgjer om CV-ankera eller bloggnavigasjonen vert viste (`/blog/` og `/om/` viser bloggnavigasjonen). CV-delen har Nano Stores-språkknappen, bloggen ein `EN`/`NO`-knapp som går til den andre språkversjonen av artikkelen; dei to har ingenting med kvarandre å gjere. Logoen er hauk-merket + «hawk-on» under `/blog/` og `/om/`, «HHL» på CV-en.
- **Umami har to ID-ar.** CV og blogg held kvar sin statistikkstraum; `Grunnoppsett.astro` vel ID etter rute.
- **Komponent-CSS finst ved sida av `global.css`.** `ArtikkelListe`, `Innhaldstabell` og `LeseProgresjon` har kvar si `.css`-fil som komponenten importerer. Skriv du same markup direkte i ein `.astro`-fil, får du ikkje den stilen — det var slik tag-sida mista tagg-wrappen. Stil som gjeld på tvers (som `.artikkel-liste` og `.artikkel-kort`) høyrer heime i `global.css`.
- **`/Blog/` (stor B) er redirect-stubbar,** ikkje ekte sider. `src/pages/Blog/[...sti].astro` genererer meta-refresh for alle innlegg og taggar; `Blog/rss.xml.ts` serverer feeden på nytt som gyldig XML, ikkje som redirect.

## Kjeldekritikk-system (obligatorisk for blogginnlegg)
Alle artiklar skal bruka den to-dimensjonale kjelde-matrisa.
- **Kvalitet (A–D):** A: Institusjonell/Forskning, B: Kvalitetsmedia, C: OSINT/Teknisk, D: Ustadfesta/Lekkasje.
- **Habilitet (1–3):** 1: Uavhengig, 2: Interessepart/Bias, 3: Partisisk/Statskontrollert.
- **Markering:** `<span id="ref-N" data-kvalitet="X" data-habilitet="Y">XY</span>\[N\] Kjeldetekst...` nedst i artikkelen.
- **Inline:** `[\[N\]](#ref-N)` plassert før punktum. `src/scripts/kjeldesystem.ts` injiserer fargekoda merke i køyretid frå `data-`-attributta, så denne ankerforma er berande.

## Artikkelformat
Blogginnlegga er feature-artiklar, ikkje notisar.
- **Lengd:** typisk 2500–4000 ord for eit fullt innlegg. Grensa er rettleiande, ikkje eit tak: treng artikkelen meir plass for kronologi, kjelder eller motargument, får han bli lengre. Ikkje stryk innhald som ber argumentet berre for å kome under 4000. Kortare notisar kan finnast, men skal vere merkte som det i ingressen.
- **Seksjonar:** 7–9 `##`-seksjonar med reelle mellomtitlar, ikkje «Bakgrunn» og «Konklusjon». Kvar seksjon skal bere eit sjølvstendig ledd i argumentet. Ein seksjon som berre gjentek tesen i nye ord, skal strykast.
- **Kronologi:** minst éin sekvens med datoar som viser korleis noko faktisk gjekk føre seg. Det er dette som skil ein feature frå ein kommentar.
- **Motargument:** skal ha eigen seksjon og byggjast i beste form før det vert svart på. Ikkje eit avsnitt til slutt.
- **Interesser:** skal skrivast fram i brødteksten. Ein leverandør som argumenterer for strengare krav, og ei fagforeining som argumenterer for medlemmene sine, skal identifiserast som det i teksten, ikkje berre kodast i habilitetsfeltet.
- **Ingen fyllsetningar** av typen «dette reiser viktige spørsmål». Kvar setning skal anten bere informasjon eller bere argumentet vidare.

## Artikkelserie under arbeid
Serie om offentleg infrastruktur og teknoføydalisme.

Engelsk-kolonnen seier om artikkelen har ein makker under `src/content/blog/en/`.
Sjå «Tospråklege artiklar» for korleis paret heng saman.

| # | Artikkel | Status | Engelsk |
|---|---|---|---|
| 1 | **Den dyraste løysinga.** Konseptvalutgreiinga som konkluderte med at statleg sky er for dyrt, og kvifor nyttekostnadsmetoden avgjorde saka før politikken kom til orde. | Publisert 9. sept. 2026 | Nei |
| 2 | **Modellen staten laga og ikkje driftar.** Noreg lagar språkmodellar gjennom Nasjonalbiblioteket, men ingen har fått i oppdrag å drifte dei som teneste. | Publisert 14. sept. 2026 | Nei |
| 3 | **Forbrukaren som vart vald bort.** Minneprodusentane prioriterer datasenter, og forbrukarmarknaden vert ikkje utkonkurrert på pris, men vald bort. | Publisert 14. sept. 2026 | Nei |
| 4 | **Kva ein offentleg leverandør faktisk kan løyse.** Tilgang, kvalitet og eigarskap til avkastninga er tre ulike klasseskilje, og ein offentleg leverandør løyser berre eitt. | Publisert 28. okt. 2026 | Ja |
| 5 | **Krigen som revisor.** Operation Epic Fury gav KI-sektoren eit etterspurnadssjokk som såg ut som validering: 13 000 mål på 38 dagar, toppbruk av token opp 4425 prosent, rekordkvartal for Palantir. Men det var eitt oppdrag på 38 dagar til 25 mrd. dollar, ikkje eit inntektsgrunnlag. Samstundes steig kostnadssida. Energigeopolitikken er den delen ingen skriv om: Iran og Venezuela stod for kring 17 prosent av Kinas oljeimport, og Chatham House og det spanske forsvarsinstituttet les åtaka som press mot kinesisk industri, medan East Asia Forum og kinesiske analytikarar meiner det gagna Kina. Usemja er saka. Skriv ikkje «proxykrig»; det rette omgrepet er økonomisk interdiksjon. | Vinkel klar, uskriven | — |
| 6 | **Kva ein stans i nye datasenter kan og ikkje kan gjera med kontrollen over data.** Statnett stansa nye reservasjonar til datasenter 9. nov. 2026 (til seinast 1. aug. 2027), og regjeringa varsla konsesjonsordning og utgreiing av statleg eigarskap. Stansforslaga (Dok. 8:6 S, 8:9 S, 8:34 LS) og dei nye grepa handlar om kraft og bygg; CLOUD Act fylgjer den som har kontroll over dataa. Suverenitet går rett gjennom når ho heiter tryggleik (energilova § 3-8), men taper når ho blir rekna på. Danmark sorterte etter funksjon, ikkje nasjonalitet. Partibidrag og habilitet er gjennomgåtte. Tospråkleg. | Publisert 27. nov. 2026 | Ja |

## Kjeldebruk og referansar
- **Verifisering:** Ved kvar endring eller nytt innlegg skal alle nye kjelder verifiserast med nettsøk. Peik alltid til spesifikke ressursar, aldri berre landingssider.
- **IEEE-stil:** Bruk IEEE-referansestil. Kvart inline-sitat skal ha eit tilsvarande span, og motsett. Ingen foreldrelause i nokon retning.
- **Kvalitet framfor mengd:** kjeldetettleik er ikkje eit tal å nå. Ei solid primærkjelde som ber ein heil seksjon er meir verdt enn fem nyhendesaker om same saka.
- **Hovudargumentet skal kvile på A-kjelder,** helst primærdokument lesaren kan opne sjølv. Bruk B og C der ingen primærkjelde finst, og sei det i teksten når det er slik. D skal grunngjevast i brødteksten, ikkje berre kodast.
- **Ei kjelde skal berre bere det ho faktisk seier.** Ikkje bruk éin referanse som dekning for eit heilt avsnitt der berre fyrste setning står i dokumentet. Manglar det belegg for eit ledd, skal det skrivast at det manglar, eller leddet strykast.

## Taggar
Taggar vert normaliserte i `src/utils/taggar.ts`, ikkje i frontmatter. Skriv taggen
slik du vil i artikkelen; ruta gjer resten.

- **`tagSlug`** gjev URL-forma: små bokstavar, `æ→e`, `ø→o`, `å→a`, berre `[a-z0-9-]`.
- **`SAMANSLÅING`** peikar taggar som tyder det same til éin kanonisk slug
  (`technology→teknologi`, `infosec→sikkerheit`, `kunstig-intelligens→ai`).
- **`VISING`** gjev namnet lesaren ser, for akronym (`ai→AI`), eigennamn
  (`linux→Linux`) og ord der æøå vart folda bort (`okonomi→økonomi`).
- **Gamle adresser under `/blog/tag/` held fram med å svare.** `gamleTagStiar`
  genererer meta-refresh frå kvar rå-tagg som ikkje lenger eig si eiga adresse.
  `/blog/tag/AI/` og `/blog/tag/økonomi/` peikar vidare i staden for å gje 404.
- **Det same gjeld `/Blog/tag/` (stor B).** `Blog/[...sti].astro` lagar ein stubb
  både for den kanoniske slugen og for rå-taggen. Ei stund gjorde han berre det
  fyrste, og då daua `/Blog/tag/AI/` og `/Blog/tag/Noreg/` i stillheit, medan
  `/Blog/tag/okonomi/` levde vidare fordi den slugen tilfeldigvis er kanonisk.
  Normaliser aldri taggen før du lagar ein stubb av han; stubben finst nettopp for
  adressa som ikkje er normalisert. Retta 18. oktober 2026.

Legg du til ein `VISING`-nøkkel, må han vere den **kanoniske slugen**, ikkje rå-taggen.
`næringspolitikk` blir `neringspolitikk`, ikkje `naringspolitikk`; det tok meg ein
runde å oppdage, sidan ein nøkkel som ikkje matchar berre gjer ingenting.

## Tospråklege artiklar
Ein artikkel som finst på begge språk, ligg som **to filer**, ikkje som ei ordliste.
Nynorskversjonen i `src/content/blog/<slug>.md`, engelsk i
`src/content/blog/en/<slug>.md`. Adressene blir `/blog/<slug>/` og
`/blog/en/<slug>/`.

**Koplinga ligg i frontmatter.** `sprak` er `nn` eller `en` (`nn` er standard), og
`omsetjing` held **nynorskslugen** i begge filene. Den engelske fila peikar altså
ikkje på den nynorske med full sti; `[...slug].astro` set sjølv på `en/`-prefikset
når han leitar etter makkeren. Begge filene skriv difor same verdi, og det er med
vilje: då treng ein ikkje hugse kva retning peikaren går.

**Ruta er ein rest-parameter.** `src/pages/blog/[...slug].astro`, ikkje `[slug]`.
Ein vanleg `[slug]` matchar ikkje skråstreken i `en/<slug>`, og dei engelske
artiklane ville berre forsvunne utan feilmelding.

**Engelsk er halden utanfor dei norske flatene.** Innleggslista, tag-sidene,
RSS-feeden og `/Blog/`-stubbane hentar innlegg med `hentInnlegg()` frå
`src/utils/innlegg.ts`, som gjev nynorsk som standard. Bruk han i staden for
`getCollection` direkte, elles må filteret hugsast på nytt. Utan det ville kvar
artikkel stått to gonger i lista og i feeden. Sitemap har ikkje det filteret, og skal
ikkje ha det: begge språkversjonane skal indekserast.

**Sitemapen held redirect-stubbane utanfor.** `astro.config.mjs` filtrerer bort alt under
`/Blog/` og tag-adresser som ikkje er sin eigen kanoniske slug. Dei er `noindex`, og
utgjorde 165 av 294 adresser før filteret kom.

**Grensesnittet fylgjer artikkelspråket.** `src/utils/i18n-blogg.ts` held
tekstane for menyen, artikkelmetaen, innhaldstabellen, lesebjelken,
kjeldekritikk-dialogen og botnteksten. `formaterDato` tek språket som tredje
argument, så datoen ikkje står på nynorsk under `lang="en"`.

Dette er **ikkje** same mekanismen som `i18n.ts`. CV-ordlista blir styrt av ein
nanostores-atom, fordi lesaren byter språk med ein knapp og teksten skal skifte i
same dokumentet. Her er språket ein eigenskap ved sida: ein engelsk artikkel er ei
anna fil på ei anna adresse, og språket kan ikkje endre seg medan du står der.
Difor går det som prop. Blandar du dei to, får du ein store som overstyrer ei side
han ikkje veit noko om, og det var nettopp den feilen CV-skriptet gjorde mot
`<html lang>`.

**Navigasjonen.** `Header.tsx` viser ein `EN`/`NO`-knapp i bloggmenyen når
`spraakUrl` finst. Han har ingenting med Nano Stores-språkbrytaren på CV-en å gjere;
den byter tekst i same dokumentet, denne går til eit anna dokument.
`Grunnoppsett.astro` set `<html lang>` etter `sprak` og legg ut gjensidige
`hreflang`-lenkjer pluss `x-default` på nynorskversjonen.

**`omsetjing` er framleis valfri,** men peikar han feil, feilar bygget. `npm run
sjekk` kontrollerer at makkeren finst, og at `sprak` svarar til mappa. Ein artikkel
utan omsetjing er framleis heilt i orden; det er den halvferdige koplinga som er feil.

**Taggane i dei engelske filene gjer ingenting,** sidan tag-sidene filtrerer dei bort.
Dei står der for å halde dei to filene like, ikkje fordi dei har ein verknad.

**Giscus står på engelsk i begge versjonane.** Det finst inga norsk omsetjing, så
`lang="en"` er ein kompromiss på nynorsksidene og tilfeldigvis rett på dei engelske.

## Giscus
- `mapping="specific"` med artikkelens slug som `term`. **Ikkje** `pathname` — det ville binde kommentartrådane til URL-en og gjere dei foreldrelause ved kvar stiendring.
- Discussions bur i **dette** repoet (kategorien Announcements). Flytta hit i august 2026; det gamle Blog-repoet hadde ingen trådar, så ingenting gjekk tapt.
- `strict="1"` — slugar som `palantir-frankrike-...` og `palantir-moderniteten-...` deler ord, og GitHub si fuzzy-søking kunne elles blande trådane.
- Giscus har inga norsk omsetjing; `lang="en"`.

## Språkvask — sjekk alltid
- **Terminologi:** 'atomvåpen' → 'kjernefysiske våpen', 'oppmerksomhet' → 'merksemd'.
- **Kløyvd infinitiv:** Korte verb endar på -a (`vera`, `gjera`), lange på -e (`analysere`).
- **Bokmålssnik:** Unngå `første` (→ `fyrste`), `blei` (→ `vart`), `noen` (→ `nokon`).
- **Schema:** Bruk `publisertDato` og `oppdatertDato` (valfri) i frontmatter. For
  omsetjingar kjem `sprak` og `omsetjing` i tillegg; sjå «Tospråklege artiklar».
- **Lesetid skal ikkje setjast for hand.** `reknaUtLesetid` i `src/utils/tekst.ts` reknar henne ut ved bygging, og feltet finst ikkje lenger i schemaet. Kjeldelista og `### Endringslogg` vert haldne utanfor rekninga. Lista blir funnen ved «## Kjelder»/«## Sources» eller, i tre eldre artiklar utan slik overskrift, ved den fyrste `<span id="ref-`. Farten er 200 ord i minuttet.
- **Filnamn:** små bokstavar, bindestrek, `ø→o`, `å→a`, `æ→e`. Under ~55 teikn.

## Tankestrek
Tankestrek skal ikkje brukast i nye artiklar. Bruk komma, kolon, parentes eller punktum
i staden, alt etter kva leddet gjer.

**Regelen gjeld framover.** Dei 21 artiklane som brukar tankestrek i dag, skal ikkje endrast.
Ei masseerstatting ville gjeve store diffar utan innhaldsverdi, og risikere å bryte
setningar der streken ber meining.

## Tryggleik
Gjennomgang 14. september 2026. Retta same dag: Astro til 7.3.2 (kritisk RCE i
AVIF-optimalisering), fotnote-førehandsvisinga i `Artikkel.astro` bygd med DOM-nodar
i staden for `innerHTML`, JSON-LD-en escapar no `<`, alle GitHub Actions er pinna til
commit-SHA med versjonen i kommentar, og workflowen brukar `npm ci`.

**Om SHA-pinninga.** Flyttbare taggar som `@v4` kan peike på ny kode utan at noko i
repoet endrar seg. SHA-ane er dei `@v4`/`@v3` løyste til 14. september 2026.
Oppgradering krev no ei medviten endring: hent ny SHA, og oppdater kommentaren.
Dependabot har sidan løfta actions i workflowane til nyare majorversjonar.
`setup-node` i `.github/actions/bygg` står att på v4; majoroppgradering der er ei eiga
avgjerd.

**Dependabot** (`.github/dependabot.yml`) held actions og npm-avhengnader oppdaterte,
vekentleg, gruppert til få pull requests. Han oppdaterer SHA-pinningane og
versjonskommentarane automatisk.

**To workflowar, éin definisjon av bygget.** `deploy.yml` køyrer på push til `master`
og endar med å publisere til Pages. `kontroll.yml` køyrer på `pull_request` og
publiserer ikkje. Utan den andre ville Dependabot-PR-ar kome heilt utan sjekkar.

Byggjestega ligg i **`.github/actions/bygg`**, ein composite action begge kallar.
Endrar du bygget, endrar du éi fil. Ein composite action passar betre enn ein
gjenbrukbar workflow her, fordi det som er felles er stega, ikkje jobbstrukturen.

**Løyve er per jobb, ikkje per workflow.** Byggjejobben køyrer `npm ci`, altså
tredjeparts installasjonsskript, og får berre `contents: read`. Berre deploy-jobben
har `pages: write` og `id-token: write`. Flytt dei ikkje attende til workflow-nivå.

**CSP-hashar.** `scripts/csp-hashar.mjs` køyrer etter `astro build` og byter ut
`'unsafe-inline'` i `script-src` med SHA-256-hashar av dei faktiske inline-skripta.
Nokre få hashar dekkjer heile nettstaden; talet står i byggjeloggen.

- **Alle sider får same settet, ikkje sine eigne.** ClientRouter køyrer skripta frå
  målsida under CSP-en til sida du kom frå, så per-side-hashar ville brote navigering.
- **`style-src` held på `'unsafe-inline'` med vilje.** Shiki fargar kode med inline
  stilar. Det er ein akseptabel rest: injisert CSS er langt mindre farleg enn injisert
  skript.
- **JSON-LD blir ikkje hasha.** `type="application/ld+json"` er ein datablokk som
  HTML-algoritmen merkjer som ikkje-køyrbar før CSP blir spurd.
- **Kjelda i `Grunnoppsett.astro` har framleis `'unsafe-inline'`.** Det gjeld berre
  dev; byggjesteget fjernar han. Skriptet kontrollerer seg sjølv og stoppar bygget om
  eit inline-skript ikkje er dekt, om `style-src` mistar `'unsafe-inline'`, eller om
  `'wasm-unsafe-eval'` forsvinn.

Astro sin eigen `security.csp` er ikkje i bruk: han støttar korkje ClientRouter eller
Shiki, og begge er i drift her.

**Framleis ope, medvite:**
- **`frame-ancestors` verkar ikkje i `<meta>`-CSP.** Spesifikasjonen ignorerer
  direktivet der, så nettstaden kan rammast inn. Lèt seg ikkje fikse utan headarar.
- **Umami-skriptet lastar utan `integrity`.** Det er den største tredjepartsflata på
  nettstaden.

**Ikkje tryggleik, og skal ikkje forvekslast med det:** Base64-kodinga av kontaktinfo
lurer naive skraparar og ingenting anna. `robots.txt` er ei oppmoding, ikkje ei sperre.

## Styling
Éi fil, `src/styles/global.css`. Designtoken, skal, CV-stilar og bloggstilar.

**Paletten står éin stad,** rett under overskrifta «Bloggstilar» omlag to tredelar
nede i fila, ikkje nedst. `:root` for lys, `html[data-theme="dark"]`
for eksplisitt val, og `@media (prefers-color-scheme: dark)` med
`html:not([data-theme="light"])` for systemval. Endrar du ein farge, må han endrast i
dei to siste; CSS kan ikkje aliase selektorar.

**Rydda 14. september 2026.** Ved samanslåinga av CV og blogg vart heile baselaget
skøytt saman utan å bli forsona: palett, reset, `html`, `body`, overskrifter, `p`, `a`
og `a:hover` stod to gonger. Sidan den seinare kopien vinn i kaskaden, var den fyrste
heilt daud. Elleve blokker, 80 linjer, fjerna.

Det farlege var ikkje storleiken, men at ein redigering i den fyrste kopien såg rett ut
og ikkje gjorde noko. `body` hadde to motstridande typografival, begge kommenterte:
`font-weight: 400` med `line-height: 1.7` «for betre lesbarheit», og seinare
`font-weight: 300` med `1.62` «for editorial eleganse». Den siste vann. Valet er no
teke: 400 og 1.7.

## Antispam og robot-kontroll
- **Kontaktinfo:** E-post og telefon er Base64-koda i `Kontakt.tsx`. Aldri legg ut i klartekst.
- **AI-sperre:** `public/robots.txt` blokkerer GPTBot, CCBot m.fl.

## Content Security Policy
Sett som `<meta http-equiv>` i `Grunnoppsett.astro`. Tre ting er load-bearing:
- `frame-src https://giscus.app` — kommentar-iframen
- `'wasm-unsafe-eval'` — Pagefind er WebAssembly
- **`connect-src https://gateway.umami.is`** — Umami lastar skriptet frå
  `cloud.umami.is`, men sender målingane til `gateway.umami.is`. Har du berre
  `cloud` i `connect-src`, lastar skriptet fint og statistikken forsvinn i
  stillheit. Denne feilen stod i CV-en frå april til august 2026.

**`font-src` og `style-src` peikar ikkje lenger ut av nettstaden.** Skrifttypane
låg som `@import` frå `fonts.googleapis.com`, så kvar lesar bad Google om filene
og Google såg IP-adressa. Filene ligg no i `public/fonts/`, og
`fonts.googleapis.com` og `fonts.gstatic.com` er tekne ut av policyen. Legg du
inn ein tredjeparts skrifttype att, må du opne policyen, og då er du tilbake til
same personvernproblemet.

## Viktig mandat
**Hugs å oppdatere denne fila (CLAUDE.md), README.md og gemini.md kvar gong det vert gjort endringar i arkitektur, teknisk stack eller viktige funksjonar.**

## Skills og agentar
`.claude/skills/kjeldeartikkel/` har metoden for å researche og skrive ein
kjeldebasert artikkel: verifisering, negative funn, kronologi før årsak,
habilitetskoding, klarspråksrunde og den tospråklege strukturen.

`.claude/agents/kjeldegranskar.md` les kvar inline-referanse saman med kjelda og
melder frå der teksten seier meir, mindre eller noko anna. Han endrar ingen filer.
Han finst fordi `npm run sjekk` berre ser formatet: artikkel 6 hadde elleve slike
feil etter at sjekken var grøn, og Copilot fann dei i PR-en i staden for at vi fann
dei før.

**`npm run kjelder -- <slug>`** nummererer kjeldene om etter fyrste sitering og
brukar same kart på den engelske makkeren. `--tørr` viser endringane utan å skrive.
Skriptet nektar når para har ulike nummer, og når artikkelen siterer med andre
former enn `[\[N\]](#ref-N)`; nokre eldre artiklar brukar `[¹](#ref-1)` eller
`[[3]](#ref-3)`, og der ville det synlege talet stått att uendra.

Skillen gjentek med vilje ikkje formatreglane i denne fila. Held du dei to i synk
for hand, driv dei frå kvarandre, og den seinare vinn i stillheit. Det har skjedd
tre gonger i dette repoet alt.

## Typesjekk i bygget
`npm run typesjekk` (`astro check`) køyrer i `npm run build`, rett etter
artikkelkontrollen, og ein typefeil stoppar bygget. Oppsettet er `tsconfig.json`, som
utvidar Astro sitt `strict`. TypeScript er halde på 6.x fordi `@astrojs/check` ikkje
støttar 7 enno.

`src/pages/blog/` og `src/pages/Blog/` skil seg berre på bokstavstorleik, og TypeScript
nektar å importere mellom dei. Kode begge treng, må liggje utanfor `pages/`, slik feeden
gjer.

## Artikkelkontroll i bygget
`npm run sjekk` (`scripts/sjekk-artiklar.mjs`) kontrollerer artiklane mot husreglane.
Steget køyrer fyrst i `npm run build`, både lokalt og i workflowane.

Kontrollerte reglar, kjelder: span utan `data-kvalitet`/`data-habilitet`, span utan
synleg kode, synleg kode som ikkje svarar til attributta, kjelder som peikar på
landingssider utan sti, og foreldrelause referansar i begge retningar.

Kontrollerte reglar, frontmatter og form: tittel over 80 teikn (blir kutta i fane og
søkjeresultat), ingress utanfor 120-400 teikn, færre enn 3 eller fleire enn 8 taggar,
`bilete` utan `bileteAlt`, tankestrek og filnamn over 55 teikn.

Kontrollerte reglar, datoar: `oppdatertDato` før `publisertDato`, datoar fram i tid,
endringslogg utan `oppdatertDato`, og `oppdatertDato` utan endringslogg.

Kontrollerte reglar, omsetjingar: `sprak` som ikkje svarar til mappa fila ligg i,
`omsetjing` som peikar på ei fil som ikkje finst, og kjeldelister som har glidd frå
kvarandre: ulike kjeldenummer, eller same nummer med ulik kode eller adresse. Adressa
blir samanlikna utan språkdelen, så `/NO/` og `/EN/` av same EU-forordning er same
kjelde. Avvika blir rekna på den engelske fila, så kvart blir talt éin gong. Den siste må køyre etter at alle
filene er lesne, sidan han spør om ei anna fil enn den som blir kontrollert.
Tankestrekregelen gjeld berre nynorsk; ein tankestrek er vanleg typografi på engelsk.

**`oppdatertDato` vert ikkje utleidd frå git, og skal ikkje bli det.** Datoen er eit
redaksjonelt signal om at innhaldet er endra, ikkje eit filtidsstempel. Commiten som
fjerna `lesetid` frå frontmatter rørte 23 artikkelfiler utan å endre eit ord; med
git-utleiing ville alle 23 fortalt lesaren at dei var oppdaterte den dagen. Set datoen
for hand når du faktisk endrar innhaldet, og skriv ein `### Endringslogg`-seksjon som
seier kva som er endra. Kontrollen krev at dei to fylgjest åt.

**Skriptet les undermapper.** Nøkkelen i grunnlinja er stien relativt til
`src/content/blog/`, så ein omsetjing står som `en/<slug>.md::<kode>` medan
nynorskartiklane står med berre filnamnet. Ei stund las skriptet mappa flatt, og då
vart `en/` ikkje kontrollert i det heile. Det synte seg ikkje som ein feil; skriptet
sa «ingen nye avvik» og talde berre ikkje omsetjingane med. Sluttlinja skil difor no
mellom artiklar og omsetjingar, slik at talet kan samanliknast med det som ligg på
disk.

**Skriptet er ein skralle, ikkje ein mur.** Avvika som alt fanst, ligg i
`scripts/kjende-avvik.json` og slepp gjennom. Eit *nytt* avvik feilar bygget. Rettar
du eit gammalt, seier skriptet frå at grunnlinja kan strammast:
`npm run sjekk -- --skriv`. Skriv aldri grunnlinja på nytt for å gjere eit nytt
avvik stille; då mistar kontrollen heile funksjonen sin.

## Kjend gjeld
Kjende avvik, førte opp utan å vere retta. Gjennomgang av denne fila mot koden
18. oktober 2026; tala under er kontrollerte same dag.

**Frå gjennomgangen 18. oktober 2026.** To ting var retta same dag:
`/Blog/tag/AI/` og `/Blog/tag/Noreg/` gav 404 fordi stubbruta normaliserte taggen
fyrst, og `gaza` mangla i `VISING`, så taggen stod som `#gaza` medan alle andre
eigennamn stod med stor bokstav.

Dei to som gjaldt omsetjingsarbeidet er retta same dag: skriptet les no undermapper,
og eit omsetjingspar som ikkje heng saman feilar bygget.

**Kjeldekodar og endringslogg**
Tala under er frå `scripts/kjende-avvik.json`, som er fasiten. Køyr `npm run sjekk`
for gjeldande stoda.

- **Heilt utan kodar:** 0 (dei siste 2 i `agentisk-identitet-og-tilgangskontroll` er retta).
- **`oppdatertDato` utan `### Endringslogg` (`dato-utan-endringslogg`):** `oljefondet-sosiologisk-okonomi-turchin-polanyi` (1), `palantir-moderniteten-sitt-skjulte-andlet` (1), `renteauk-feil-medisin-og-behovet-for-prisstyring` (1).

Retta 14. september 2026: 51 tomme spanar er fylte ut, 35 spanar i fire artiklar er
falda frå det gamle toespan-formatet, og ein motstridande kode i `narrativkrigen` er
retta.

**Om toespan-formatet,** sidan eg fyrst skildra det feil. Fire artiklar brukte
`<span data-kvalitet="B">B</span><span class="kjelde-badge--habilitet">2</span>`.
Habiliteten mangla ikkje; han låg i ein søskenspan. Men skriptet i `Artikkel.astro`
les berre `data-` frå spanen med `id`, så inline-merket viste halve koden medan
kjeldelista viste heile. Formatet finst ikkje lenger i repoet.

**Filnamn over 55 teikn**
- `den-skjore-iran-usa-vapenkvilaog-kva-som-kan-kollapse-ho.md` (59). Har òg skrivefeil i slug-en: manglande bindestrek i `vapenkvilaog`.
- `gen-z-opproret-og-den-stille-politiske-omveltinga-i-sor.md` (58).
- `kritiske-mineral-og-den-nye-industrielle-rivaliseringa.md` (57).

Å endre eit filnamn endrar URL-en og bryt Giscus-tråden, sidan slugen er `term`. Skal dette
rettast, må det gjerast saman med ein redirect-stubb og omdøyping av Discussion-tråden.

## Git og Deploy
- Push til `master` trigger auto-deploy via GitHub Actions.
- Statiske filer ligg i `public/`. Ikkje bruk kopisteg i workflowen — lokale bygg skal vere identiske med CI.
- **PR-mal:** `.github/pull_request_template.md` har sjekklista for artiklar og kode. Ho gjentek ikkje reglane i denne fila, berre peikar på dei; endrar du ein regel her, sjå om sjekkpunktet i malen må endrast òg. Dependabot brukar ikkje malen.
