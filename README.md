# Zorčina škola

Výuková hra pro 3. třídu: slovní druhy, psaní i/y a skupiny s ě, státní symboly ČR.
Po každém cvičení přijde odměna od postaviček (šaráda, diskotéka, zametení cvičení, rachejtle).

- `index.html` – hotová stránka (GitHub Pages)
- `src/app.html` + `src/symbols.js` – zdroj, `./build.sh` sestaví `index.html` i `zorka.html`

## Vyjmenovaná slova (`vyjmenovana-slova/`)

Samostatná appka na plochu: https://latentlight-create.github.io/skola-hrou/vyjmenovana-slova/

- 7 písmen (B, L, M, P, S, V, Z), každé má svého maskota ze svých slov (kobyla Bára, medvídek Plyšík, myška Mína, netopýr Pepík, sýkorka Pípa, vydra Věrka, žabák Jazýček)
- u každého písmena 9 her: Vláček slov, Pexeso, Hádanky, Nakrm zvířátko, Raketa i/y, Rodinka slov, Skládačka, Osmisměrka, Detektiv chyb; navíc bonus Slova-dvojčata (být × bít…)
- `slova.js` = všechna slova a úlohy (zápis `kob(y)la`, chyby ve větách `{kobila|kobyla}`), `zvirata.js` = maskoti, `index.html` = hry; bez buildu
- `?test` zpřístupní `window.__vs` pro automatické testy

## Tea + Zorka = koně (`kone/`)

Koňská encyklopedie podle zadání, které Zorka s kamarádkou Teou napsaly na žlutý papír („text o koních a pak k tomu kvíz, plemena a zbarvení, hry, pexeso s koňma… a bude tam sněžit“).
Samostatná appka na plochu: https://latentlight-create.github.io/skola-hrou/kone/

- 12 kapitol (kůň, původ a vývoj, tělo a smysly, chody, jídlo, spánek, stádo, barvy, plemena, islandský kůň, koně a lidé, ve stáji), ke každé kvíz → rozeta
- 10 her: pexeso (i pro dvě hráčky), velký kvíz, malíř koní + stáj, parkur ve sněhu, nakrm koně, vyčisti koně, poznej plemeno, jakou má barvu, koňská řeč, dostihy pro dva
- `kun.js` = vlastní kreslený SVG kůň (barvy, odznaky, vzory, typy kůň/islanďan/tahoun/hříbě/Převalský, nálady, chody krok–klus–cval–trysk–tölt–mimochod s inverzní kinematikou nohou)
- `data.js` = texty kapitol, kvízy, plemena, barvy; `foto.js` = fotky z Wikimedia Commons (načítají se odtamtud, autor a licence u každé fotky); `app.js` = stránka a widgety; `hry.js` = hry; bez buildu
- `?test` zpřístupní `window.__chody`, `window.__kviz`, `window.__parkur` pro automatické testy

## Lada + Zorka = Psi (`psi/`)

Sestra koňské encyklopedie, tentokrát o psech, pro Ladu a Zorku (Jirka: „udělej to samé, ale o psech“, název „Lada + Zorka = Psi“).
Samostatná appka na plochu: https://latentlight-create.github.io/skola-hrou/psi/

- 13 kapitol (pes, z vlka pes, nos/uši/tlapky, chody, jídlo, spánek, psí řeč a bezpečnost „buď strom“, štěňata, srst a barvy, plemena, husky a spřežení, psí hrdinové, pes v rodině), ke každé kvíz → rozeta
- 12 her: pexeso (i pro dvě hráčky), velký kvíz, namaluj si psa + psí bouda, agility ve sněhu, najdi pamlsek (čich), nakrm psa, vykoupej psa, co uděláš (bezpečnost), poznej plemeno, jaká je to srst, co ti pes říká, spřežení pro dva
- `pes.js` = vlastní kreslený SVG pes: tvary 37 plemen (`TVARY`), barvy, vzory (pálení, trikolóra, skvrny, merle, žíhání, maska, husky…), srst (krátká, dlouhá, huňatá, kudrnatá, drsná, hedvábná), uši, ocasy, nálady, pózy (stojí, sedí, leží, úklona, krčí se) a chody; API stejné jako `kone/kun.js`
- `app.js` = motor převzatý z koní + psí widgety (chody 4 psů, z vlka pes, anatomie, čich, psí vidění, noc v pelíšku, řeč těla, srst, měřicí stěna, spřežení s povely); `hry.js`, `data.js`, `foto.js` (Wikimedia Commons); bez buildu

## Příběh chleba (`chleb/`)

Prvouka podle Zorčiny učebnice (Řemesla a obchod, str. 12–13): od zrnka přes mlýn až do pece. Průvodkyně je myška Zrnka a za každý oddíl Zorka upeče jedno pečivo do výlohy své pekárny.
Samostatná appka na plochu: https://latentlight-create.github.io/skola-hrou/chleb/

- 12 učebních oddílů:
  - příběh v pěti komiksových obrázcích (žací stroj s koňmi z `../kone/kun.js`)
  - seřazení příběhu, na poli, ve mlýně (vodní mlýn v řezu)
  - zkoumej mouku smysly, suroviny a náčiní, kvásek
  - pekař peče (díže, hnětení, kynutí, ošatky, pec)
  - ve tři ráno (hodiny, ruční mlýnek), dřív a dnes
  - v pekárně (obsluha zákazníků), co je v chlebu (složení na obalu)
- 3 hry: pexeso, chytej suroviny, plakát pekárny
- zkoušení u tabule a písemka se známkou; zajímavosti navíc (přísloví, chléb a sůl, chlebové placky)
- `kresby.js` = myška, pečivo, náčiní, scény a pekárna (SVG); `app.js` = motor; `hry.js` = typy úloh; `data.js` = obsah, tahák a fotky z Wikimedia Commons; bez buildu
- `hlas/` = nahrané texty k poslechu (hlas Zuzana z macOS). Po změně textů je přegeneruj: `mkdir -p /tmp/hlas && node src/chleb-hlas/gen.mjs chleb chleb/hlas /tmp/hlas src/chleb-hlas/pad.py`. Když soubor chybí, stránka použije hlas prohlížeče.
- `?test` zpřístupní `window.__chl`; `?test&demo=pribeh2` otevře konkrétní krok

## Vánoční dárky (`vanoce/`)

Štědrý večer 2026: člověk ťukne na svůj dárek, z nabídky si vybere aktivitu, splní ji a jde si vybrat dárek pod stromeček. Dárky se nečíslují. Splněné aktivity zůstanou v nabídce označené a znovu vybrat nejdou.

- Tři druhy aktivit: hry na iPadu (Zorka 8, Lada 12, Máma 5, Táta 5), živá předvádění před ostatními (10 návrhů na osobu, v nastavení se vybírá, které platí) a úkoly navíc: pro Zorku 11 z učiva 3. třídy, pro Ladu 7 z páté třídy, o psech a o severu. Lada i Zorka mají v nabídce stejně, po 24 aktivitách; když se jedné něco přidá, přidat i druhé.
- `app.js` úvod, nabídka, spouštění her, pozvánka pro dárek, nastavení. Stav je jen v `localStorage` daného zařízení (klíč `vanoce-darky-2026-b`).
- `hry-zorka.js`, `hry-ucivo.js`, `hry-lada.js`, `hry-lada2.js`, `hry-rodice.js`, `hry-zive.js` aktivity, `koledy.js` noty lidových koled, `zaklad.js` pomocné funkce a zvuky, `scena.js` noční krajina, `obr.js` a `obr2.js` obrázky do nabídky (každá aktivita má vlastní).
- Hry na čas: stromeček 10 s (po neúspěchu o 1 s víc a ozdoby jinde), rozdíly 30 s (+5), bludiště 40 s (+10).
- Nastavení: podržet hvězdu vpravo nahoře 3 sekundy. Ve hře tatáž hvězda umí aktivitu přeskočit.
- Zvířata jsou z `../kone/kun.js` a `../psi/pes.js`.

## Dračák (`dracak/`)

Hra „vyber si svůj osud“ podle zadání, které Lada a Zorka namluvily (prosinec 2026). Hráčka si vybere číslo (postava), tvar (moc), oči ve tmě (zvíře), měšec, nebo batoh, a království. Pak jí aplikace vypráví příběh a ona rozhoduje.
https://latentlight-create.github.io/skola-hrou/dracak/

- Velký příběh **Kdo ukradl noc** (`pribeh-noc.js`, kresby v `noc-kresby.js`): 5 kapitol, medián 34 rozhodnutí, 9 konců, zápisník se stopami a sliby, paměť na to, komu hráčka pomohla, doslov. Vznikl podle připomínek holek (chtěly cíl, delší a složitější děj, průšvihy místo okamžitých konců a hlavolamy).
- `hlavolamy.js`: šest hlavolamů (trubky, převoz, kód trezoru, falešná hvězda, tajné písmo, vodní plošina), každý ve dvou obtížnostech: Zorka lehčí, Lada těžší. Umějí poradit další krok a dají se obejít.
- 5 krátkých příběhů: 10 postav, 8 mocí, 8 zvířat, 117 scén, 65 konců, 8 náhodných setkání. Každá překážka má řešení pro každou moc, další cesty otevírá zvíře, věc v batohu a postava.
- `data.js` postavy, moci, zvířata, věci, bydliště, setkání; `pribehy1.js` a `pribehy2.js` příběhy (zápis scén je popsaný nahoře v souboru, nový příběh = další klíč v `PR`; značky velkého příběhu jsou popsané v `pribeh-noc.js`)
- `loutky.js` papírové loutky a ikony, `kulisy.js` kulisy (vše SVG v kódu), `zvuk.js` zvuky a čtení nahlas hlasem iPadu, `app.js` motor, profil a Kniha osudů. Kůň a husky jsou z `../kone/kun.js` a `../psi/pes.js`. Bez buildu.
- Stav je jen v `localStorage` zařízení (klíč `dracak-1`), každá holka má svůj. Při změně souborů zvednout `?v=` v `index.html`.

## Výprava do Litvínova (`vyprava/`)

Hra pro obě holky naráz: pěšky z Prahy do Litvínova po skutečné trase, 177 km a 30 zastavení na skutečných místech. Vznikla po dvou kolech připomínek k Dračáku (větší mapa, reálná místa, starší styl, střídání, učení).
https://latentlight-create.github.io/skola-hrou/vyprava/

- Na začátku si každá vytočí na kole štěstí postavu, vlasy, oči, nos, ruce, dar a batoh; z toho plynou síla, rychlost, důvtip a kouzla. Věci do batohu a barvu bundy si vybírají samy.
- `zastaveni.js` všech 30 zastavení (rozhodnutí, rozhlížení ve fotce, minihry, otázky: první pro Ladu, druhá pro Zorku), závěrečná zkouška paměti a konce; zápis je popsaný nahoře v souboru. `hry.js` sedm miniher, `kolo.js` kolo štěstí a věci, `postavy.js` hrdinky, `bytosti.js` svítící bytosti, `app.js` motor.
- `mapa.jpg` je vykreslená z výškových dat (Open-Meteo/Copernicus, OpenTopoData/SRTM), řeky a trasa (`trasa.js`) jsou z OpenStreetMap (© přispěvatelé OpenStreetMap, trasa OSRM).
- `foto.js` fotky z Wikimedia Commons s autorem a licencí, načítají se odtamtud (bez internetu se nezobrazí); uvedené jsou v deníku výpravy.
- Fakta ověřená na Wikipedii a dalších zdrojích 28. 12. 2026. Stav je v `localStorage` (klíč `vyprava-1`). Při změně zvednout `?v=`.

## Brána pod Hazmburkem (`hazmburk/`)

Zkušební úsek nové Výpravy: volně průchozí mapa sedmi míst (Hazmburk, Třebenice, Boreč, Doksany, Budyně, Libochovice a ostrov v mlze, který na mapě není). Chodí se šipkami tam i zpátky, věci se berou do dvou batohů a přetahují se na postavy, na sebe a do brány. Princip je inspirovaný hrou ČT Déčko Bankovkovi: Vánoční překvapení, kresby, příběh a hádanky jsou vlastní.
https://latentlight-create.github.io/skola-hrou/hazmburk/

- Cíl je brána s tváří a třemi zámky. **Klíč**: sněhulákova poklička → vodník → kus ledu → Dech na Borči (vzbudí ho píšťalka = bezový prut + permoníkův nožík). **Čísla 8-9-6-4**: borečka → profesor Purkyně → sklíčko → čtyři nápisy v krajině. **Dračí oko**: křen → krokodýl s ohněm, lucerna + svíčka → mlha → Zapomněnka → granát → brus.
- Vodník bere věci jen od Zorky (červená), krokodýl jen od Lady (modrá), aby si je holky podávaly. Klepadla na konci drží obě najednou.
- `mista.js` místa, dialogy, co se kam dá přetáhnout (zápis je popsaný nahoře), nápisy `RUNY` a nápovědy psa `RADY`. `hadanky.js` váhy, okno v kapli, melodie, i/y (Zorka vyjmenovaná slova, Lada shoda přísudku), brus, věže. `malby.js` postavy a kulisy, `veci.js` věci do batohu, `app.js` motor.
- Bere si `../psi/pes.js`, `../kone/kun.js`, `../vyprava/zvuk.js`, `../vyprava/postavy.js` a `../vyprava/mapa.jpg`. Podobu holek přebírá z rozehrané Výpravy, když v zařízení je.
- `foto.js` fotky z Wikimedia Commons, načítají se odtamtud, autoři jsou na úvodní obrazovce. Stav je v `localStorage` (klíč `hazmburk-1`). Při změně zvednout `?v=`.

## Kůň se sluncem na čele (`hvozd/`)

Fantasy hra pro Ladu a Zorku, volně podle slovenské pohádky Slncový kôň. Stejný princip jako Hazmburk (průchozí mapa, dva batohy, přetahování), ale devět vymyšlených míst Temného hvozdu, čtyři podkovy do kamenné brány a vzpomínky babi Darinky a dědy Petra.
https://latentlight-create.github.io/skola-hrou/hvozd/

- Začátek: každá si ve čtyřech krocích složí hrdinku (`hrdinky.js`), obě najednou, a pojmenují vlče.
- **Podkovy.** Měděná: láhev → jméno berana + mikrofon → bouřka → blesk zapálí výheň; mříž (sovy, houby, žáby = 5-8-6-3) → slza + zrcadla → ruda → foukání. Železná: sochor → páka → klíč + rok → potichu kolem medvěda. Zlatá: vzor dřevěnice → čučoriedky, cencúľ, mach → 4 litry. Stříbrná: sůl → tři ovečky → vlna → Zornička. Plátno → namalované křídlo → šarkan je přenese na Slunečnou horu.
- **Vzpomínky** (`vzpominky.js`): šest otázek na babi a dědu, odpověď se ve hře použije a rozsvítí lucernu na buku. Text i nahrávky zůstávají jen v zařízení (`localStorage` klíč `hvozd-1`, IndexedDB `hvozd`), ven jdou jen tlačítkem Uložit knihu. Do repozitáře nikdy nedávat skutečné odpovědi.
- **Telefon a hodinky** (`spojeni.js`, `ovladac.html`): u závěrečných vater. QR kód pro telefon, odkaz přes Zprávy pro hodinky; posílá se jen čas ťuknutí přes veřejný přenos ppng.io. Jde to i bez nich, prstem na iPadu.
- `mista.js` místa, dialogy (Bača a Ježibaba slovensky, tlačítko česky), rady vlčete. `hadanky.js` patnáct hádanek, `malby.js` postavy, `veci.js` věci, `zvuk.js` pár nahrávek z Freesoundu (CC0, fujara František Krstenik) a mikrofon, `app.js` motor.
- `bg/` pozadí vykreslená vlastním skriptem (procedurální malba), `bg/mapa.jpg` náhledy. Při změně zvednout `?v=`.

## Sedm světel pod horou (`svetla/`)

Třetí průchozí hra pro Ladu a Zorku, zhruba dvakrát delší než Hazmburk a Hvozd. Vymyšlená vesnička Lichtendorf na německé straně Krušných hor: dřevění lidé (louskáček Křup, kouřící mužík, horník se svíčkou), nahoře sníh, dole štoly. Na světelném oblouku zhaslo sedm svíček a holky je nosí zpátky.
https://latentlight-create.github.io/skola-hrou/svetla/

- **Mapa:** 16 míst v řezu horou (4 × 4), dvě řady venku, dvě pod zemí. Po vločce od paní Zimy jezdí nahoře psí spřežení, po rozšoupání vozíků dole hunt.
- **Hlavolamy (18):** hanojská pyramida, orgány v dřevěném panákovi, zrcadlové hodiny, krajka jedním tahem, světové strany, klouzačka po ledě, vlastní vločka (kreslení se šesti osami), kdo jak zimuje, bludiště po ozvěně, rozšoupání vozíků, soukolí, počítání na linkách Adama Riese, kouzelný čtverec, násobky na kamenech, čepice trpaslíků, tvrdost nerostů, zámek z německých číslovek, zhasínačka 3 × 3.
- **Oříšky:** 22 chytáků a otázek (tělo, zvířata, počty) schovaných v ořeších; za jádra se platí veverce a Berggeistovi.
- **Slovníček:** německá slova, která cestou zazní, se sama zapisují do zápisníku.
- **Soubory:** `app.js` (stroj hry), `mista.js` (místa, postavy, rady), `hadanky.js`, `otazky.js`, `veci.js`, `malby.js`, `zvuk.js` (tiché zvuky a hrací strojek se Steigerlied), `bg/` (pozadí malovaná skriptem). Hrdinky a jejich podobu si hra bere z `hvozd/` (jen čte).
- Stav se ukládá do `localStorage` pod klíčem `svetla-1`.

## Spící obr (`obr/`)

Čtvrtá průchozí hra pro Ladu a Zorku: lidské tělo, přátelství a zvládání emocí, angličtina, matematika a logika, zároveň malá příprava na přijímačky na gymnázium. Obr Gorm leží sto let a na břiše mu vyrostla vesnice. Hlava zapomněla, proč se neprobudil, ale tělo si pamatuje: každá jeho část vydá jeden střípek snu.
https://latentlight-create.github.io/skola-hrou/obr/

- **Místa (13):** vesnice, dlaň, koleno, palec u nohy, ústa, krk, ucho, mozek, plíce, srdce, žaludek, ledviny, oko. Mapa je obr v řezu, po rozjetí krve po ní vozí krvinka.
- **Hlavolamy (30):** 10 pro Ladu, 10 pro Zorku, 10 společných; vybral je Jirka z padesáti návrhů. Opravdové měření tepu (20 vteřin, tedy třetina minuty), společné dýchání, rozkazy v angličtině, chůze podle hlasu, skládání sítě krychle, sudoku z orgánů a další.
- **Rodina:** hra posílá holky zeptat se táty, mamky, babičky a dědy. Odpovědi jdou zapsat i nahrát, na konci hlasy rodiny budí obra a vše se dá uložit jako rodinná kniha. Texty a nahrávky zůstávají jen v zařízení (`localStorage`, IndexedDB `obr`), do repozitáře nikdy nepatří.
- **Soubory:** `app.js` (stroj hry), `mista.js` (místa, rozhovory, rady Kapky), `hadanky.js`, `pribeh.js` (střípky, otázky pro rodinu, nahrávání, kniha), `veci.js`, `malby.js`, `zvuk.js`, `bg/` (pozadí malovaná skriptem). Podobu hrdinek a kreslicí pomůcky bere z `hvozd/`, koně z `kone/` (jen čte).
- Stav se ukládá do `localStorage` pod klíčem `obr-1`.

## Dům po prababičce (`dum/`)

Pátá průchozí hra pro obě (leden 2027). Zdědily dům čarodějky, který se chystá odejít na vlastních botách. Šest obyvatel má v předsíni sbalené kufry; kdo dostane, co potřebuje, vybalí a dá holkám jeden slovenský řádek z prababiččina dopisu. Dveře bez kliky otevře ohnutá mosazná věc, kterou nosí od začátku (kľučka = klika).

- **Skládání postavy** v deseti krocích (`hrdinky.js`): 16 účesů, halenky, sukně i kalhoty, boty, rukavice, klobouky, pláště, 10 bláznovin, 37 barev včetně duhové a galaxie; kouzelné jméno s míchačkou, 8 zvířat (`zvirata.js`, jednorožec z `../kone/kun.js`), 6 mocí. Bláznovina, zvíře i moc mají na každém místě vlastní text (`UMI` v `pribeh.js`) a dohrát jde s každou volbou.
- **20 míst** (`mista.js`), 13 otevřených hned, u zavřených je zámek a přesně se řekne, co chybí. Tajné chodby přes mapu otevře lustr v jídelně.
- **33 hlavolamů** (`hadanky.js`): 13 Lada, 13 Zorka, 7 spolu, k tomu vlastní látka a dobrovolná věž z klobouků. Hodně slovenštiny (pivnica, kel a kapusta, horké a horúce).
- Věci (`veci.js`) se odevzdávají, zůstávají, nebo si je jedna z nich oblékne. Batohy mají 5, později 8 míst, zbytek visí na věšáku v předsíni.
- Uložení `localStorage` klíč `dum-1`. Kreslicí pomůcky bere z `../hvozd/malby.js`. Při změně zvednout `?v=` v `index.html`.

## Co jíme (`ziviny/`)

Jednostránkový přehled pěti skupin živin (bílkoviny, tuky, sacharidy, vitaminy, minerální látky) podle Jirkova návrhu `ziviny-web-navrh.html`.
https://latentlight-create.github.io/skola-hrou/ziviny/ – jeden soubor `index.html` bez buildu, ikony Lucide z jsDelivr, světlý i tmavý režim. Soukromá kopie jako artifact: https://claude.ai/artifact/UDVmSsvFj8SRZSe3x1zLid
