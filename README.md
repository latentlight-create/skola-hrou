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
