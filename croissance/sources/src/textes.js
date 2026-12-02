// Textes du graphique en trois langues. La langue est choisie à la compilation (VITE_LANGUE = fr, es ou it).
export const LANGUES = {
  fr: {
    lang: 'fr',
    titre: 'Le Kirghizistan connaît la deuxième plus forte croissance au monde depuis le début de la guerre',
    chapo: 'Croissance cumulée du PIB en volume entre 2021 et 2025, en %',
    cle: 'Asie centrale et Caucase', note: 'Pays de plus d’un million d’habitants uniquement. Données 2025 estimées par le FMI pour la Côte d’Ivoire, la Guinée, la RD Congo et le Togo.',
    reperes: 'Repères',
    court: { ARE: 'Émirats', COD: 'RD Congo' },
    notes: { GUY: 'pétrole', MAC: 'rebond après le Covid', VEN: 'rebond après l’effondrement' },
    pays: { CIV: 'Côte d’Ivoire', PAN: 'Panama', TGO: 'Togo', ARE: 'Émirats arabes unis', GIN: 'Guinée', MNG: 'Mongolie', GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirghizistan', VEN: 'Venezuela', GEO: 'Géorgie', RWA: 'Rwanda', ARM: 'Arménie', CPV: 'Cap-Vert', TJK: 'Tadjikistan', FJI: 'Fidji', ABW: 'Aruba', ETH: 'Éthiopie', IND: 'Inde', COD: 'RD Congo', NER: 'Niger', VNM: 'Viêt Nam', BEN: 'Bénin', MDV: 'Maldives', UZB: 'Ouzbékistan', LCA: 'Sainte-Lucie', KAZ: 'Kazakhstan', WLD: 'Monde', RUS: 'Russie', EU: 'Union' },
    source: 'Source : FMI · Graphique : Le Grand Continent',
    aria: 'Graphique en barres classant les 20 pays de plus d’un million d’habitants dont le PIB en volume a le plus progressé entre 2021 et 2025. Le Guyana arrive en tête avec 275,0 %, devant le Kirghizistan (47,2 %). La Géorgie, l’Arménie, le Tadjikistan, l’Ouzbékistan et la Mongolie figurent aussi dans le classement. Pour comparaison, le PIB mondial progresse de 14,9 %.'
  },
  es: {
    lang: 'es',
    titre: 'Kirguistán registra el segundo mayor crecimiento del mundo desde el inicio de la guerra',
    chapo: 'Crecimiento acumulado del PIB en volumen entre 2021 y 2025, en %',
    cle: 'Asia Central y Cáucaso', note: 'Solo países de más de un millón de habitantes. Datos de 2025 estimados por el FMI para Costa de Marfil, Guinea, la RD del Congo y Togo.',
    reperes: 'Referencias',
    court: { ARE: 'Emiratos', COD: 'RD Congo', CIV: 'C. de Marfil' },
    notes: { GUY: 'petróleo', MAC: 'repunte tras el covid', VEN: 'repunte tras el colapso' },
    pays: { CIV: 'Costa de Marfil', PAN: 'Panamá', TGO: 'Togo', ARE: 'Emiratos Árabes Unidos', GIN: 'Guinea', MNG: 'Mongolia', GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirguistán', VEN: 'Venezuela', GEO: 'Georgia', RWA: 'Ruanda', ARM: 'Armenia', CPV: 'Cabo Verde', TJK: 'Tayikistán', FJI: 'Fiyi', ABW: 'Aruba', ETH: 'Etiopía', IND: 'India', COD: 'RD del Congo', NER: 'Níger', VNM: 'Vietnam', BEN: 'Benín', MDV: 'Maldivas', UZB: 'Uzbekistán', LCA: 'Santa Lucía', KAZ: 'Kazajistán', WLD: 'Mundo', RUS: 'Rusia', EU: 'Unión' },
    source: 'Fuente: FMI · Gráfico: El Grand Continent',
    aria: 'Gráfico de barras que clasifica los 20 países de más de un millón de habitantes cuyo PIB en volumen más creció entre 2021 y 2025. Guyana encabeza la lista con un 275,0 %, por delante de Kirguistán (47,2 %). Georgia, Armenia, Tayikistán, Uzbekistán y Mongolia también figuran en la clasificación. A modo de comparación, el PIB mundial crece un 14,9 %.'
  },
  it: {
    lang: 'it',
    titre: 'Il Kirghizistan registra la seconda crescita più forte al mondo dall’inizio della guerra',
    chapo: 'Crescita cumulata del PIL in volume tra il 2021 e il 2025, in %',
    cle: 'Asia centrale e Caucaso', note: 'Solo paesi con più di un milione di abitanti. Dati 2025 stimati dal FMI per Costa d’Avorio, Guinea, RD del Congo e Togo.',
    reperes: 'Riferimenti',
    court: { ARE: 'Emirati', COD: 'RD Congo' },
    notes: { GUY: 'petrolio', MAC: 'ripresa dopo il Covid', VEN: 'ripresa dopo il crollo' },
    pays: { CIV: 'Costa d’Avorio', PAN: 'Panama', TGO: 'Togo', ARE: 'Emirati Arabi Uniti', GIN: 'Guinea', MNG: 'Mongolia', GUY: 'Guyana', MAC: 'Macao', KGZ: 'Kirghizistan', VEN: 'Venezuela', GEO: 'Georgia', RWA: 'Ruanda', ARM: 'Armenia', CPV: 'Capo Verde', TJK: 'Tagikistan', FJI: 'Figi', ABW: 'Aruba', ETH: 'Etiopia', IND: 'India', COD: 'RD del Congo', NER: 'Niger', VNM: 'Vietnam', BEN: 'Benin', MDV: 'Maldive', UZB: 'Uzbekistan', LCA: 'Santa Lucia', KAZ: 'Kazakistan', WLD: 'Mondo', RUS: 'Russia', EU: 'Unione' },
    source: 'Fonte: FMI · Grafico: Il Grand Continent',
    aria: 'Grafico a barre che classifica i 20 paesi con più di un milione di abitanti il cui PIL in volume è cresciuto di più tra il 2021 e il 2025. In testa la Guyana con il 275,0 %, davanti al Kirghizistan (47,2 %). Nella classifica figurano anche Georgia, Armenia, Tagikistan, Uzbekistan e Mongolia. A titolo di confronto, il PIL mondiale cresce del 14,9 %.'
  }
};
export const T = LANGUES[import.meta.env.VITE_LANGUE || 'fr'];
