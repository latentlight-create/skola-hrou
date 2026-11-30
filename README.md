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
