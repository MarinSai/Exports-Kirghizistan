// Textes du graphique en trois langues. La langue est choisie à la compilation (VITE_LANGUE = fr, es ou it).
export const LANGUES = {
  fr: {
    lang: 'fr',
    titre: 'La croissance du Kirghizistan, troisième plus forte au monde depuis le début de la guerre',
    chapo: 'Croissance cumulée du PIB en volume entre 2021 et 2025, en %, les 20 premières économies sur 195',
    cle: ['Kirghizistan', 'Autres pays d’Asie centrale et du Caucase', 'Autres pays'],
    reperes: 'Repères',
    notes: { GUY: 'pétrole', MAC: 'rebond après le Covid', VEN: 'rebond après l’effondrement' },
    pays: { GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirghizistan', VEN: 'Venezuela', GEO: 'Géorgie', RWA: 'Rwanda', ARM: 'Arménie', CPV: 'Cap-Vert', TJK: 'Tadjikistan', FJI: 'Fidji', ABW: 'Aruba', ETH: 'Éthiopie', IND: 'Inde', COD: 'RD Congo', NER: 'Niger', VNM: 'Viêt Nam', BEN: 'Bénin', MDV: 'Maldives', UZB: 'Ouzbékistan', LCA: 'Sainte-Lucie', KAZ: 'Kazakhstan', WLD: 'Monde', RUS: 'Russie', EU: 'Union' },
    source: 'Source : FMI, Perspectives de l’économie mondiale (données 2025 en partie estimées) · Graphique : Le Grand Continent',
    aria: 'Graphique en barres classant les 20 économies dont le PIB en volume a le plus progressé entre 2021 et 2025. Le Guyana arrive en tête avec 274,8 %, devant Macao (60,3 %) et le Kirghizistan (47,2 %). La Géorgie, l’Arménie, le Tadjikistan et l’Ouzbékistan figurent aussi dans le classement. Pour comparaison, le Kazakhstan progresse de 21,3 %, le monde de 14,9 %, la Russie de 8,7 % et l’Union de 7,5 %.'
  },
  es: {
    lang: 'es',
    titre: 'El crecimiento de Kirguistán, el tercero más fuerte del mundo desde el inicio de la guerra',
    chapo: 'Crecimiento acumulado del PIB en volumen entre 2021 y 2025, en %, las 20 primeras economías de 195',
    cle: ['Kirguistán', 'Otros países de Asia Central y del Cáucaso', 'Otros países'],
    reperes: 'Referencias',
    notes: { GUY: 'petróleo', MAC: 'repunte tras el covid', VEN: 'repunte tras el colapso' },
    pays: { GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirguistán', VEN: 'Venezuela', GEO: 'Georgia', RWA: 'Ruanda', ARM: 'Armenia', CPV: 'Cabo Verde', TJK: 'Tayikistán', FJI: 'Fiyi', ABW: 'Aruba', ETH: 'Etiopía', IND: 'India', COD: 'RD del Congo', NER: 'Níger', VNM: 'Vietnam', BEN: 'Benín', MDV: 'Maldivas', UZB: 'Uzbekistán', LCA: 'Santa Lucía', KAZ: 'Kazajistán', WLD: 'Mundo', RUS: 'Rusia', EU: 'Unión' },
    source: 'Fuente: FMI, Perspectivas de la economía mundial (datos de 2025 en parte estimados) · Gráfico: El Grand Continent',
    aria: 'Gráfico de barras que clasifica las 20 economías cuyo PIB en volumen más creció entre 2021 y 2025. Guyana encabeza la lista con un 274,8 %, por delante de Macao (60,3 %) y Kirguistán (47,2 %). Georgia, Armenia, Tayikistán y Uzbekistán también figuran en la clasificación. A modo de comparación, Kazajistán crece un 21,3 %, el mundo un 14,9 %, Rusia un 8,7 % y la Unión un 7,5 %.'
  },
  it: {
    lang: 'it',
    titre: 'La crescita del Kirghizistan, la terza più forte al mondo dall’inizio della guerra',
    chapo: 'Crescita cumulata del PIL in volume tra il 2021 e il 2025, in %, le prime 20 economie su 195',
    cle: ['Kirghizistan', 'Altri paesi dell’Asia centrale e del Caucaso', 'Altri paesi'],
    reperes: 'Riferimenti',
    notes: { GUY: 'petrolio', MAC: 'ripresa dopo il Covid', VEN: 'ripresa dopo il crollo' },
    pays: { GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirghizistan', VEN: 'Venezuela', GEO: 'Georgia', RWA: 'Ruanda', ARM: 'Armenia', CPV: 'Capo Verde', TJK: 'Tagikistan', FJI: 'Figi', ABW: 'Aruba', ETH: 'Etiopia', IND: 'India', COD: 'RD del Congo', NER: 'Niger', VNM: 'Vietnam', BEN: 'Benin', MDV: 'Maldive', UZB: 'Uzbekistan', LCA: 'Santa Lucia', KAZ: 'Kazakistan', WLD: 'Mondo', RUS: 'Russia', EU: 'Unione' },
    source: 'Fonte: FMI, Prospettive dell’economia mondiale (dati 2025 in parte stimati) · Grafico: Il Grand Continent',
    aria: 'Grafico a barre che classifica le 20 economie il cui PIL in volume è cresciuto di più tra il 2021 e il 2025. In testa la Guyana con il 274,8 %, davanti a Macao (60,3 %) e al Kirghizistan (47,2 %). Nella classifica figurano anche Georgia, Armenia, Tagikistan e Uzbekistan. A titolo di confronto, il Kazakistan cresce del 21,3 %, il mondo del 14,9 %, la Russia dell’8,7 % e l’Unione del 7,5 %.'
  }
};
export const T = LANGUES[import.meta.env.VITE_LANGUE || 'fr'];
