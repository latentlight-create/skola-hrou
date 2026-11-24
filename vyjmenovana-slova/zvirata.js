/* Maskoti písmen – každé zvířátko je ze „svých“ vyjmenovaných slov.
   viewBox 0 0 140 110, kouká doprava, nohy na y≈102. */
const ZV={
kobyla:`<g class="telo">
<path class="ocas" style="transform-origin:28px 50px" d="M28 48 C14 50 10 66 16 88 C20 78 20 66 30 56 Z" fill="#f2c14e"/>
<g class="noha nB" style="transform-origin:36px 62px"><rect x="32" y="58" width="8" height="40" rx="4" fill="#b8804a"/><rect x="30.5" y="95" width="11" height="7" rx="2" fill="#5a3a20"/></g>
<g class="noha nA" style="transform-origin:78px 62px"><rect x="74" y="58" width="8" height="40" rx="4" fill="#b8804a"/><rect x="72.5" y="95" width="11" height="7" rx="2" fill="#5a3a20"/></g>
<ellipse cx="58" cy="54" rx="34" ry="16" fill="#e0a868"/>
<ellipse cx="60" cy="62" rx="22" ry="5" fill="#f0c48e"/>
<g class="noha nA" style="transform-origin:44px 62px"><rect x="40" y="58" width="8" height="40" rx="4" fill="#e0a868"/><rect x="38.5" y="95" width="11" height="7" rx="2" fill="#5a3a20"/></g>
<g class="mava" style="transform-origin:86px 60px"><g class="noha nB" style="transform-origin:86px 60px"><rect x="82" y="56" width="8" height="42" rx="4" fill="#e0a868"/><rect x="80.5" y="95" width="11" height="7" rx="2" fill="#5a3a20"/></g></g>
<g class="hlava" style="transform-origin:84px 50px">
<path d="M76 54 L90 18 L104 22 L94 58 Z" fill="#e0a868"/>
<path d="M74 52 L78 44 L81 44 L83 36 L86 35 L88 27 L91 26 L92 18 L97 13 L94 22 L80 56 Z" fill="#f2c14e"/>
<ellipse cx="110" cy="27" rx="18" ry="10" transform="rotate(30 110 27)" fill="#e0a868"/>
<ellipse cx="121" cy="34" rx="8" ry="7" transform="rotate(30 121 34)" fill="#f7d6b0"/>
<circle cx="123" cy="35" r="1.8" fill="#5a3a20"/>
<circle cx="103" cy="22" r="3.2" fill="#1a1008"/><circle cx="104.2" cy="21" r="1.1" fill="#fff"/>
<path d="M100.5 19.6 l-2.6 -2.4 M102.6 18.7 l-0.9 -3.3 M105 19 l0.8 -3.2" stroke="#1a1008" stroke-width="1.2" stroke-linecap="round"/>
<path d="M95 15 L96 3 L102 13 Z" fill="#b8804a"/>
<path d="M116 41 q4 2 8 -1" fill="none" stroke="#7a4a20" stroke-width="1.5" stroke-linecap="round"/>
<g transform="translate(88 18) rotate(-24)"><path d="M0 0 L-8 -5 L-8 5 Z M0 0 L8 -5 L8 5 Z" fill="#ff5d8f"/><circle r="2.7" fill="#e23b78"/></g>
</g></g>`,
medved:`<g class="telo">
<g class="noha nB" style="transform-origin:62px 82px"><rect x="55" y="78" width="14" height="24" rx="7" fill="#9a6532"/><ellipse cx="63" cy="100" rx="9" ry="5" fill="#d9b88a"/></g>
<ellipse cx="53" cy="66" rx="7" ry="13" transform="rotate(22 53 66)" fill="#9a6532"/>
<ellipse cx="70" cy="70" rx="23" ry="24" fill="#b87a3e"/>
<ellipse cx="74" cy="74" rx="14" ry="15" fill="#ecd0a4"/>
<path d="M74 60 v28" stroke="#b87a3e" stroke-width="1.4" stroke-dasharray="3 3"/>
<rect x="53" y="76" width="9" height="9" rx="2" fill="#d99a5a" stroke="#7a4a20" stroke-width="1" stroke-dasharray="2 1.6"/>
<g class="noha nA" style="transform-origin:78px 82px"><rect x="71" y="78" width="14" height="24" rx="7" fill="#b87a3e"/><ellipse cx="80" cy="100" rx="9" ry="5" fill="#ecd0a4"/></g>
<g class="mava" style="transform-origin:86px 58px"><rect x="80" y="54" width="12" height="26" rx="6" fill="#b87a3e"/><ellipse cx="86" cy="79" rx="6.5" ry="5" fill="#ecd0a4"/></g>
<g class="hlava" style="transform-origin:74px 50px">
<circle cx="57" cy="18" r="9" fill="#b87a3e"/><circle cx="57" cy="18" r="4.5" fill="#ecd0a4"/>
<circle cx="90" cy="16" r="9" fill="#b87a3e"/><circle cx="90" cy="16" r="4.5" fill="#ecd0a4"/>
<circle cx="74" cy="34" r="21" fill="#b87a3e"/>
<ellipse cx="85" cy="41" rx="11" ry="8.5" fill="#ecd0a4"/>
<ellipse cx="89" cy="37.5" rx="4.2" ry="3.2" fill="#3a2414"/>
<path d="M89 41 v3 M85 45 q4 3 8 0" fill="none" stroke="#3a2414" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="70" cy="29" r="2.8" fill="#2a1a10"/><circle cx="70.9" cy="28.1" r=".9" fill="#fff"/>
<circle cx="83" cy="27" r="2.8" fill="#2a1a10"/><circle cx="83.9" cy="26.1" r=".9" fill="#fff"/>
<circle cx="64" cy="39" r="3.6" fill="#ff9fb0" opacity=".55"/>
</g>
<path d="M63 51 L74 55.5 L63 60 Z M85 51 L74 55.5 L85 60 Z" fill="#e23b36"/><circle cx="74" cy="55.5" r="3" fill="#b8231f"/>
</g>`,
mys:`<g class="telo">
<path class="ocas" style="transform-origin:38px 78px" d="M38 78 C22 82 18 64 8 66 C2 67 2 74 7 76" fill="none" stroke="#f0a0b2" stroke-width="3.2" stroke-linecap="round"/>
<g class="noha nB" style="transform-origin:46px 84px"><rect x="42" y="80" width="7" height="20" rx="3.5" fill="#8e8ea0"/></g>
<g class="noha nA" style="transform-origin:82px 84px"><rect x="78" y="80" width="7" height="20" rx="3.5" fill="#8e8ea0"/></g>
<ellipse cx="64" cy="76" rx="30" ry="18" fill="#b4b4c6"/>
<ellipse cx="68" cy="87" rx="20" ry="6" fill="#e6e6f0"/>
<g class="noha nA" style="transform-origin:52px 86px"><rect x="48" y="82" width="7" height="20" rx="3.5" fill="#b4b4c6"/><ellipse cx="53" cy="101" rx="5.5" ry="3" fill="#f0a0b2"/></g>
<g class="mava" style="transform-origin:88px 84px"><g class="noha nB" style="transform-origin:88px 84px"><rect x="84.5" y="80" width="7" height="21" rx="3.5" fill="#b4b4c6"/><ellipse cx="89" cy="101" rx="5.5" ry="3" fill="#f0a0b2"/></g></g>
<g class="hlava" style="transform-origin:90px 72px">
<circle cx="89" cy="50" r="12" fill="#a4a4b8"/><circle cx="89" cy="50" r="7.5" fill="#f7b8c6"/>
<ellipse cx="100" cy="67" rx="17" ry="13.5" fill="#b4b4c6"/>
<path d="M106 58 Q121 64 126 70 Q117 78 104 76 Z" fill="#b4b4c6"/>
<circle cx="104" cy="48" r="12" fill="#c2c2d2"/><circle cx="104" cy="48" r="7.5" fill="#f7b8c6"/>
<circle cx="125.5" cy="70" r="3.8" fill="#e2557f"/>
<circle cx="107" cy="63" r="3.2" fill="#1d1d28"/><circle cx="108.1" cy="61.9" r="1.1" fill="#fff"/>
<path d="M116 72 l15 -4 M116 74 l15 1.5 M115 76 l13 5" stroke="#6a6a7a" stroke-width=".9"/>
<circle cx="109" cy="71" r="3.2" fill="#ff9fb6" opacity=".55"/>
</g></g>`,
netopyr:`<g class="telo">
<g class="kridlo kL" style="transform-origin:61px 52px"><path d="M61 46 C47 33 27 29 7 38 C12 44 12 50 9 57 C18 52 24 55 26 63 C32 57 40 59 42 67 C48 61 56 61 61 62 Z" fill="#4a3a6a"/><path d="M61 48 L24 39 M61 53 L40 55" stroke="#6d5a96" stroke-width="1.5"/></g>
<g class="kridlo kR" style="transform-origin:79px 52px"><path d="M79 46 C93 33 113 29 133 38 C128 44 128 50 131 57 C122 52 116 55 114 63 C108 57 100 59 98 67 C92 61 84 61 79 62 Z" fill="#4a3a6a"/><path d="M79 48 L116 39 M79 53 L100 55" stroke="#6d5a96" stroke-width="1.5"/></g>
<ellipse cx="70" cy="60" rx="14" ry="18" fill="#5b4a80"/>
<ellipse cx="70" cy="64" rx="8" ry="11" fill="#8b7ab0"/>
<path d="M65 76 l-2 7 M75 76 l2 7" stroke="#3a2c55" stroke-width="2.6" stroke-linecap="round"/>
<g class="hlava" style="transform-origin:70px 48px">
<path d="M59 34 L55 14 L67 27 Z M81 34 L85 14 L73 27 Z" fill="#5b4a80"/>
<path d="M60 30 L58 20 L64 27 Z M80 30 L82 20 L76 27 Z" fill="#f7a6c0"/>
<circle cx="70" cy="38" r="13" fill="#5b4a80"/>
<circle cx="65" cy="36" r="4.6" fill="#fff"/><circle cx="75" cy="36" r="4.6" fill="#fff"/>
<circle cx="66" cy="36.6" r="2.5" fill="#1d1d28"/><circle cx="76" cy="36.6" r="2.5" fill="#1d1d28"/>
<path d="M65 44 q5 4 10 0" fill="none" stroke="#1d1d28" stroke-width="1.6" stroke-linecap="round"/>
<path d="M67 45.2 l1 3 l1 -2.6 Z M71 45.6 l1 3 l1 -2.8 Z" fill="#fff"/>
<circle cx="60.5" cy="42" r="2.6" fill="#ff9fb6" opacity=".6"/><circle cx="79.5" cy="42" r="2.6" fill="#ff9fb6" opacity=".6"/>
</g></g>`,
sykorka:`<g class="telo">
<path class="ocas" style="transform-origin:46px 66px" d="M48 61 L13 69 L15 78 L48 72 Z" fill="#4e6f9c"/>
<g class="noha nB" style="transform-origin:64px 84px"><path d="M64 84 L62 100 M62 100 l-5 1.5 M62 100 l5 1" fill="none" stroke="#6b6b78" stroke-width="3" stroke-linecap="round"/></g>
<g class="noha nA" style="transform-origin:74px 84px"><path d="M74 84 L76 100 M76 100 l-5 1 M76 100 l6 .5" fill="none" stroke="#6b6b78" stroke-width="3" stroke-linecap="round"/></g>
<ellipse cx="70" cy="66" rx="27" ry="22" fill="#8fb84e"/>
<path d="M78 45 C98 52 99 80 79 88 C67 90 59 84 59 74 C65 62 71 52 78 45 Z" fill="#ffd84a"/>
<path d="M86 50 C88 62 86 76 80 86" fill="none" stroke="#1d1d28" stroke-width="5" stroke-linecap="round"/>
<g class="mava" style="transform-origin:66px 57px"><path d="M66 55 C55 57 45 66 43 79 C54 77 64 70 71 61 Z" fill="#5b7fae"/><path d="M49 73 L64 62 M47 77 L60 68" stroke="#fff" stroke-width="1.6" opacity=".8"/></g>
<g class="hlava" style="transform-origin:86px 50px">
<circle cx="90" cy="38" r="16" fill="#1d1d28"/>
<ellipse cx="94" cy="43" rx="9" ry="6.5" fill="#fff"/>
<path d="M104 34 L116 38 L104 41 Z" fill="#3a3a44"/>
<circle cx="99" cy="32.5" r="3" fill="#fff"/><circle cx="99.7" cy="32.7" r="1.8" fill="#1d1d28"/>
<circle cx="97" cy="46" r="2.4" fill="#ff9fb6" opacity=".6"/>
</g></g>`,
vydra:`<g class="telo">
<path class="ocas" style="transform-origin:32px 74px" d="M34 67 C20 70 8 80 2 92 C14 88 24 84 36 80 Z" fill="#7a4e2e"/>
<g class="noha nB" style="transform-origin:40px 80px"><rect x="35" y="76" width="10" height="24" rx="5" fill="#6a4226"/></g>
<g class="noha nA" style="transform-origin:84px 80px"><rect x="79" y="76" width="10" height="24" rx="5" fill="#6a4226"/></g>
<ellipse cx="62" cy="74" rx="36" ry="15" fill="#8a5a36"/>
<ellipse cx="72" cy="82" rx="24" ry="6" fill="#c8996a"/>
<g class="noha nA" style="transform-origin:48px 82px"><rect x="43" y="78" width="10" height="24" rx="5" fill="#8a5a36"/><ellipse cx="49" cy="101" rx="7" ry="3.5" fill="#5a3820"/></g>
<g class="mava" style="transform-origin:92px 80px"><g class="noha nB" style="transform-origin:92px 80px"><rect x="87" y="76" width="10" height="26" rx="5" fill="#8a5a36"/><ellipse cx="93" cy="101" rx="7" ry="3.5" fill="#5a3820"/></g></g>
<g class="hlava" style="transform-origin:96px 66px">
<circle cx="97" cy="48" r="5.5" fill="#8a5a36"/><circle cx="97" cy="48" r="2.6" fill="#5a3820"/>
<circle cx="106" cy="60" r="16" fill="#8a5a36"/>
<ellipse cx="114" cy="66" rx="11.5" ry="9" fill="#e3c39a"/>
<ellipse cx="121" cy="61" rx="4.4" ry="3.4" fill="#2a1a10"/>
<circle cx="108" cy="54" r="3.1" fill="#1a1008"/><circle cx="109" cy="53" r="1" fill="#fff"/>
<path d="M114 70 q4 3 8 0" fill="none" stroke="#5a3820" stroke-width="1.5" stroke-linecap="round"/>
<path d="M119 66 l14 -3 M119 68 l14 1 M118 70 l12 5" stroke="#5a3820" stroke-width=".9"/>
<circle cx="103" cy="65" r="3" fill="#ff9fb6" opacity=".45"/>
</g></g>`,
zabak:`<g class="telo">
<ellipse cx="46" cy="89" rx="22" ry="12" fill="#3f9e45"/>
<path d="M28 98 L62 97 Q68 101 60 103 L28 103 Q22 101 28 98 Z" fill="#3f9e45"/>
<ellipse cx="66" cy="76" rx="32" ry="24" fill="#5cc35c"/>
<ellipse cx="74" cy="86" rx="20" ry="12" fill="#c8f0a0"/>
<g fill="#3f9e45"><circle cx="56" cy="66" r="3.2"/><circle cx="67" cy="58" r="2.5"/><circle cx="50" cy="78" r="2.4"/></g>
<g class="noha nA" style="transform-origin:86px 84px"><rect x="81" y="80" width="9" height="20" rx="4.5" fill="#4bb04f"/><ellipse cx="88" cy="101" rx="7" ry="3" fill="#3f9e45"/></g>
<g class="mava" style="transform-origin:94px 82px"><g class="noha nB" style="transform-origin:94px 82px"><rect x="90" y="78" width="9" height="22" rx="4.5" fill="#5cc35c"/><ellipse cx="96" cy="101" rx="7" ry="3" fill="#4bb04f"/></g></g>
<g class="hlava" style="transform-origin:94px 64px">
<path d="M78 60 C80 44 116 44 122 60 C124 70 110 76 96 76 C84 76 76 70 78 60 Z" fill="#5cc35c"/>
<circle cx="88" cy="46" r="10" fill="#5cc35c"/><circle cx="88" cy="46" r="7" fill="#fff"/><circle cx="90" cy="46" r="3.6" fill="#1d1d28"/><circle cx="91" cy="45" r="1.1" fill="#fff"/>
<circle cx="106" cy="44" r="10" fill="#5cc35c"/><circle cx="106" cy="44" r="7" fill="#fff"/><circle cx="108" cy="44" r="3.6" fill="#1d1d28"/><circle cx="109" cy="43" r="1.1" fill="#fff"/>
<path d="M90 66 Q106 72 121 62" fill="none" stroke="#2d7a32" stroke-width="2" stroke-linecap="round"/>
<g class="jazyk" style="transform-origin:118px 64px"><path d="M118 63 C126 60 132 57 135 59 C138 62 133 66 127 66 C123 66 120 65.5 118 65 Z" fill="#ff6f91"/></g>
<circle cx="100" cy="67" r="3" fill="#ff9fb6" opacity=".55"/>
<path d="M90 33 l3 -9 l4 6 l3 -8 l3 8 l4 -6 l3 9 Z" fill="#ffc93c" stroke="#e0a800" stroke-width="1"/>
</g></g>`
};
