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

## Co jíme (`ziviny/`)

Jednostránkový přehled pěti skupin živin (bílkoviny, tuky, sacharidy, vitaminy, minerální látky) podle Jirkova návrhu `ziviny-web-navrh.html`.
https://latentlight-create.github.io/skola-hrou/ziviny/ – jeden soubor `index.html` bez buildu, ikony Lucide z jsDelivr, světlý i tmavý režim. Soukromá kopie jako artifact: https://claude.ai/artifact/UDVmSsvFj8SRZSe3x1zLid
