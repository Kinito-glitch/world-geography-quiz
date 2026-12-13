const GEO_PLACES = [
  // Morza i zatoki (6)
  {
    id: 'srodziemne',
    name: 'Śródziemne',
    enName: 'Mediterranean Sea',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 35.5,
    lng: 18.0,
    zoom: 4,
    toleranceKm: 900,
    hint: 'Morze między Europą, Afryką i Azją, połączone z Atlantykiem przez Cieśninę Gibraltarską.'
  },
  {
    id: 'karaibskie',
    name: 'Karaibskie',
    enName: 'Caribbean Sea',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 15.0,
    lng: -75.0,
    zoom: 5,
    toleranceKm: 800,
    hint: 'Morze w zachodniej części Oceanu Atlantyckiego, między Ameryką Środkową, Południową i Antylami.'
  },
  {
    id: 'polnocne',
    name: 'Północne',
    enName: 'North Sea',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 56.5,
    lng: 3.5,
    zoom: 5,
    toleranceKm: 450,
    hint: 'Morze szelfowe Oceanu Atlantyckiego między Wielką Brytanią, Skandynawią i Europą Zachodnią.'
  },
  {
    id: 'norweskie',
    name: 'Norweskie',
    enName: 'Norwegian Sea',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 67.0,
    lng: 3.0,
    zoom: 4,
    toleranceKm: 650,
    hint: 'Morze na północny zachód od wybrzeży Norwegii, między Islandią a Półwyspem Skandynawskim.'
  },
  {
    id: 'baltyckie',
    name: 'Bałtyckie',
    enName: 'Baltic Sea',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 58.0,
    lng: 19.5,
    zoom: 5,
    toleranceKm: 450,
    hint: 'Śródlądowe morze w Europie Północnej, połączone z Morzem Północnym przez Cieśniny Duńskie.'
  },
  {
    id: 'zat_meksykanska',
    name: 'Zat. Meksykańska',
    enName: 'Gulf of Mexico',
    category: 'morza',
    subcategory: 'Morza i zatoki',
    lat: 25.0,
    lng: -90.0,
    zoom: 5,
    toleranceKm: 700,
    hint: 'Rozległa zatoka Oceanu Atlantyckiego otoczona przez USA, Meksyk i Kubę.'
  },

  // Rzeki Afryki (3)
  {
    id: 'nil',
    name: 'Nil z Kagerą',
    enName: 'Nile (with Kagera)',
    category: 'rzeki',
    subcategory: 'Rzeki Afryki',
    lat: 21.0,
    lng: 31.0,
    zoom: 4,
    toleranceKm: 1100,
    hint: 'Najdłuższa rzeka Afryki, płynąca z rejonu Jeziora Wiktorii przez Sudan i Egipt do Morza Śródziemnego.'
  },
  {
    id: 'kongo',
    name: 'Kongo',
    enName: 'Congo River',
    category: 'rzeki',
    subcategory: 'Rzeki Afryki',
    lat: -1.5,
    lng: 20.0,
    zoom: 5,
    toleranceKm: 850,
    hint: 'Najbardziej zasobna w wodę rzeka Afryki, dwukrotnie przecinająca równik w Afryce Środkowej.'
  },
  {
    id: 'niger',
    name: 'Niger',
    enName: 'Niger River',
    category: 'rzeki',
    subcategory: 'Rzeki Afryki',
    lat: 13.5,
    lng: 2.5,
    zoom: 5,
    toleranceKm: 850,
    hint: 'Główna rzeka Afryki Zachodniej, tworząca duży łuk przez Mali, Niger i Nigerię do Zatoki Gwinejskiej.'
  },

  // Rzeki Europy (8)
  {
    id: 'wolga',
    name: 'Wołga',
    enName: 'Volga River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 52.0,
    lng: 46.0,
    zoom: 5,
    toleranceKm: 750,
    hint: 'Najdłuższa rzeka Europy, płynąca przez Rosję i uchodząca do Morza Kaspijskiego.'
  },
  {
    id: 'dunaj',
    name: 'Dunaj',
    enName: 'Danube River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 46.5,
    lng: 19.0,
    zoom: 5,
    toleranceKm: 650,
    hint: 'Druga co do długości rzeka Europy, płynąca ze Schwarzwaldu przez 10 państw do Morza Czarnego.'
  },
  {
    id: 'laba',
    name: 'Łaba',
    enName: 'Elbe River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 52.0,
    lng: 11.8,
    zoom: 6,
    toleranceKm: 350,
    hint: 'Rzeka w Czechach i Niemczech, uchodząca do Morza Północnego w rejonie Hamburga.'
  },
  {
    id: 'loara',
    name: 'Loara',
    enName: 'Loire River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 47.4,
    lng: 0.7,
    zoom: 6,
    toleranceKm: 350,
    hint: 'Najdłuższa rzeka Francji, uchodząca do Oceanu Atlantyckiego (Zatoka Biskajska).'
  },
  {
    id: 'niemen',
    name: 'Niemen',
    enName: 'Neman River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 54.6,
    lng: 24.0,
    zoom: 6,
    toleranceKm: 320,
    hint: 'Rzeka na Białorusi, Litwie i granicy z obwodem królewieckim, uchodząca do Zalewu Kurońskiego.'
  },
  {
    id: 'sekwana',
    name: 'Sekwana',
    enName: 'Seine River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 48.9,
    lng: 2.3,
    zoom: 6,
    toleranceKm: 300,
    hint: 'Rzeka w północnej Francji przepływająca przez Paryż i uchodząca do kanału La Manche.'
  },
  {
    id: 'tamiza',
    name: 'Tamiza',
    enName: 'Thames River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 51.5,
    lng: -0.1,
    zoom: 7,
    toleranceKm: 250,
    hint: 'Główna rzeka południowej Anglii, przepływająca przez Londyn do Morza Północnego.'
  },
  {
    id: 'ren',
    name: 'Ren',
    enName: 'Rhine River',
    category: 'rzeki',
    subcategory: 'Rzeki Europy',
    lat: 50.0,
    lng: 8.0,
    zoom: 6,
    toleranceKm: 380,
    hint: 'Jedna z najważniejszych rzek Europy Zachodniej, płynąca z Alp przez Niemcy i Holandię do Morza Północnego.'
  },

  // Rzeki Azji (9)
  {
    id: 'jangcy',
    name: 'Jangcy',
    enName: 'Yangtze River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 30.6,
    lng: 112.0,
    zoom: 4,
    toleranceKm: 1000,
    hint: 'Najdłuższa rzeka Azji (Chiny), płynąca z Wyżyny Tybetańskiej do Morza Wschodniochińskiego.'
  },
  {
    id: 'ob',
    name: 'Ob z Irtyszem',
    enName: 'Ob (with Irtysh)',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 60.0,
    lng: 72.0,
    zoom: 4,
    toleranceKm: 1000,
    hint: 'Wielki system rzeczny w Azji Zachodniej (Syberia Zachodnia), uchodzący do Zatoki Obskiej (Morze Karskie).'
  },
  {
    id: 'huanghe',
    name: 'Huanghe',
    enName: 'Yellow River (Huang He)',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 36.5,
    lng: 110.0,
    zoom: 5,
    toleranceKm: 850,
    hint: 'Rzeka Żółta w północnych Chinach, płynąca przez Wyżynę Lessową do Morza Żółtego.'
  },
  {
    id: 'amur',
    name: 'Amur',
    enName: 'Amur River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 48.5,
    lng: 132.0,
    zoom: 5,
    toleranceKm: 850,
    hint: 'Rzeka na granicy Rosji i Chin, uchodząca do Cieśniny Tatarskiej (Morze Ochockie).'
  },
  {
    id: 'lena',
    name: 'Lena',
    enName: 'Lena River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 64.0,
    lng: 126.0,
    zoom: 4,
    toleranceKm: 950,
    hint: 'Wielka rzeka Syberii Wschodniej, uchodząca rozległą deltą do Morza Łaptiewów.'
  },
  {
    id: 'jenisej',
    name: 'Jenisej',
    enName: 'Yenisei River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 62.0,
    lng: 90.0,
    zoom: 4,
    toleranceKm: 950,
    hint: 'Rzeka w centralnej Syberii, płynąca z południa na północ do Morza Karskiego.'
  },
  {
    id: 'indus',
    name: 'Indus',
    enName: 'Indus River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 29.0,
    lng: 70.5,
    zoom: 5,
    toleranceKm: 750,
    hint: 'Główna rzeka Pakistanu, biorąca początek w Tybecie i uchodząca do Morza Arabskiego.'
  },
  {
    id: 'ganges',
    name: 'Ganges',
    enName: 'Ganges River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 25.5,
    lng: 83.0,
    zoom: 5,
    toleranceKm: 700,
    hint: 'Święta rzeka Indii i Bangladeszu, płynąca u podnóża Himalajów do Zatoki Bengalskiej.'
  },
  {
    id: 'eufrat',
    name: 'Eufrat',
    enName: 'Euphrates River',
    category: 'rzeki',
    subcategory: 'Rzeki Azji',
    lat: 34.0,
    lng: 41.0,
    zoom: 5,
    toleranceKm: 650,
    hint: 'Rzeka w Azji Zachodniej (Turcja, Syria, Irak), tworząca z Tygrysem Mezopotamię i uchodząca do Zatoki Perskiej.'
  },

  // Rzeki Ameryki Północnej (5)
  {
    id: 'missisipi',
    name: 'Missisipi z Missouri',
    enName: 'Mississippi-Missouri',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Północnej',
    lat: 37.0,
    lng: -90.0,
    zoom: 4,
    toleranceKm: 1000,
    hint: 'Największy system rzeczny Ameryki Północnej (USA), uchodzący do Zatoki Meksykańskiej.'
  },
  {
    id: 'mackenzie',
    name: 'Mackenzie',
    enName: 'Mackenzie River',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Północnej',
    lat: 64.5,
    lng: -125.0,
    zoom: 4,
    toleranceKm: 750,
    hint: 'Najdłuższa rzeka Kanady, płynąca z Wielkiego Jeziora Niewolniczego do Morza Beauforta.'
  },
  {
    id: 'rio_grande',
    name: 'Rio Grande',
    enName: 'Rio Grande',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Północnej',
    lat: 29.5,
    lng: -103.5,
    zoom: 5,
    toleranceKm: 750,
    hint: 'Rzeka wyznaczająca granicę między USA (Teksas) a Meksykiem, uchodząca do Zatoki Meksykańskiej.'
  },
  {
    id: 'jukon',
    name: 'Jukon',
    enName: 'Yukon River',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Północnej',
    lat: 64.5,
    lng: -150.0,
    zoom: 4,
    toleranceKm: 750,
    hint: 'Wielka rzeka północno-zachodniej Kanady i Alaski, uchodząca do Morza Beringa.'
  },
  {
    id: 'kolorado',
    name: 'Kolorado',
    enName: 'Colorado River',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Północnej',
    lat: 36.1,
    lng: -112.1,
    zoom: 5,
    toleranceKm: 650,
    hint: 'Rzeka w południowo-zachodnich USA i Meksyku, znana z Wielkiego Kanionu, uchodząca do Zatoki Kalifornijskiej.'
  },

  // Rzeki Australii (1)
  {
    id: 'murray_darling',
    name: 'Murray - Darling',
    enName: 'Murray-Darling',
    category: 'rzeki',
    subcategory: 'Rzeki Australii',
    lat: -34.0,
    lng: 142.0,
    zoom: 5,
    toleranceKm: 700,
    hint: 'Największy system rzeczny Australii w południowo-wschodniej części kontynentu.'
  },

  // Rzeki Ameryki Południowej (3)
  {
    id: 'amazonka',
    name: 'Amazonka',
    enName: 'Amazon River',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Południowej',
    lat: -3.1,
    lng: -60.0,
    zoom: 4,
    toleranceKm: 1200,
    hint: 'Najbardziej zasobna w wodę rzeka świata, płynąca przez Nizinę Amazonki do Oceanu Atlantyckiego.'
  },
  {
    id: 'orinoko',
    name: 'Orinoko',
    enName: 'Orinoco River',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Południowej',
    lat: 7.5,
    lng: -65.5,
    zoom: 5,
    toleranceKm: 650,
    hint: 'Wielka rzeka północnej Ameryki Południowej (Wenezuela i Kolumbia), uchodząca do Atlantyku.'
  },
  {
    id: 'parana',
    name: 'Parana z Paragwajem',
    enName: 'Paraná (with Paraguay)',
    category: 'rzeki',
    subcategory: 'Rzeki Ameryki Południowej',
    lat: -27.5,
    lng: -58.5,
    zoom: 5,
    toleranceKm: 850,
    hint: 'Drugi co do wielkości system rzeczny Ameryki Południowej, uchodzący do estuarium La Plata.'
  },

  // Jeziora Europy (2)
  {
    id: 'ladoga',
    name: 'Ładoga',
    enName: 'Lake Ladoga',
    category: 'jeziora',
    subcategory: 'Jeziora Europy',
    lat: 60.8,
    lng: 31.5,
    zoom: 6,
    toleranceKm: 250,
    hint: 'Największe jezioro Europy, położone w północno-zachodniej Rosji w pobliżu Petersburga.'
  },
  {
    id: 'onega',
    name: 'Onega',
    enName: 'Lake Onega',
    category: 'jeziora',
    subcategory: 'Jeziora Europy',
    lat: 61.7,
    lng: 35.4,
    zoom: 6,
    toleranceKm: 250,
    hint: 'Drugie co do wielkości jezioro Europy, położone w Karelii (Rosja) na północny wschód od Ładogi.'
  },

  // Jeziora Azji (5)
  {
    id: 'aralskie',
    name: 'Aralskie',
    enName: 'Aral Sea',
    category: 'jeziora',
    subcategory: 'Jeziora Azji',
    lat: 45.0,
    lng: 60.0,
    zoom: 6,
    toleranceKm: 320,
    hint: 'Wysychające jezioro bezodpływowe w Azji Centralnej, na granicy Kazachstanu i Uzbekistanu.'
  },
  {
    id: 'bajkal',
    name: 'Bajkał',
    enName: 'Lake Baikal',
    category: 'jeziora',
    subcategory: 'Jeziora Azji',
    lat: 53.5,
    lng: 108.0,
    zoom: 5,
    toleranceKm: 400,
    hint: 'Najgłębsze jezioro świata (1642 m), położone na Syberii w Rosji.'
  },
  {
    id: 'balchasz',
    name: 'Bałchasz',
    enName: 'Lake Balkhash',
    category: 'jeziora',
    subcategory: 'Jeziora Azji',
    lat: 46.2,
    lng: 74.5,
    zoom: 6,
    toleranceKm: 320,
    hint: 'Rozległe jezioro we wschodnim Kazachstanie, w połowie słodkie, w połowie słone.'
  },
  {
    id: 'martwe',
    name: 'M. Martwe',
    enName: 'Dead Sea',
    category: 'jeziora',
    subcategory: 'Jeziora Azji',
    lat: 31.5,
    lng: 35.5,
    zoom: 7,
    toleranceKm: 200,
    hint: 'Słone jezioro w rowie tektonicznym na granicy Izraela i Jordanii – największa depresja na lądach.'
  },
  {
    id: 'kaspijskie',
    name: 'M. Kaspijskie',
    enName: 'Caspian Sea',
    category: 'jeziora',
    subcategory: 'Jeziora Azji',
    lat: 42.0,
    lng: 50.5,
    zoom: 5,
    toleranceKm: 550,
    hint: 'Największe jezioro świata (bezodpływowe, słone), położone na pograniczu Europy i Azji.'
  },

  // Jeziora Afryki (3)
  {
    id: 'wiktorii',
    name: 'Wiktorii',
    enName: 'Lake Victoria',
    category: 'jeziora',
    subcategory: 'Jeziora Afryki',
    lat: -1.0,
    lng: 33.0,
    zoom: 6,
    toleranceKm: 350,
    hint: 'Największe jezioro Afryki, położone na granicy Tanzanii, Ugandy i Kenii.'
  },
  {
    id: 'tanganika',
    name: 'Tanganika',
    enName: 'Lake Tanganyika',
    category: 'jeziora',
    subcategory: 'Jeziora Afryki',
    lat: -6.2,
    lng: 29.5,
    zoom: 6,
    toleranceKm: 380,
    hint: 'Jedno z najgłębszych i najdłuższych jezior tektonicznych świata w Wielkich Rowach Afrykańskich.'
  },
  {
    id: 'czad',
    name: 'Czad',
    enName: 'Lake Chad',
    category: 'jeziora',
    subcategory: 'Jeziora Afryki',
    lat: 13.1,
    lng: 14.0,
    zoom: 6,
    toleranceKm: 280,
    hint: 'Płytkie, zanikające jezioro w strefie Sahelu, na styku Czadu, Nigerii, Nigru i Kamerunu.'
  },

  // Jeziora Australii (1)
  {
    id: 'eyre',
    name: 'Eyre',
    enName: 'Lake Eyre',
    category: 'jeziora',
    subcategory: 'Jeziora Australii',
    lat: -28.4,
    lng: 137.4,
    zoom: 6,
    toleranceKm: 350,
    hint: 'Największe słone jezioro okresowe Australii, położone w najniższym punkcie kontynentu.'
  },

  // Jeziora Ameryki Północnej (3)
  {
    id: 'gorne',
    name: 'Górne',
    enName: 'Lake Superior',
    category: 'jeziora',
    subcategory: 'Jeziora Ameryki Północnej',
    lat: 47.7,
    lng: -87.5,
    zoom: 6,
    toleranceKm: 350,
    hint: 'Największe z Wielkich Jezior Amerykańskich (i największe słodkowodne jezioro powierzchniowo na świecie).'
  },
  {
    id: 'huron',
    name: 'Huron',
    enName: 'Lake Huron',
    category: 'jeziora',
    subcategory: 'Jeziora Ameryki Północnej',
    lat: 44.8,
    lng: -82.4,
    zoom: 6,
    toleranceKm: 300,
    hint: 'Drugie co do wielkości z Wielkich Jezior Amerykańskich, na granicy USA i Kanady.'
  },
  {
    id: 'michigan',
    name: 'Michigan',
    enName: 'Lake Michigan',
    category: 'jeziora',
    subcategory: 'Jeziora Ameryki Północnej',
    lat: 44.0,
    lng: -87.0,
    zoom: 6,
    toleranceKm: 300,
    hint: 'Jedyne z Wielkich Jezior Amerykańskich leżące w całości na terytorium USA.'
  },

  // Jeziora Ameryki Południowej (1)
  {
    id: 'maracaibo',
    name: 'Maracaibo',
    enName: 'Lake Maracaibo',
    category: 'jeziora',
    subcategory: 'Jeziora Ameryki Południowej',
    lat: 9.8,
    lng: -71.5,
    zoom: 6,
    toleranceKm: 250,
    hint: 'Wielkie jezioro (laguna) w północno-zachodniej Wenezueli, połączone z Morzem Karaibskim.'
  },

  // Cieśniny (9)
  {
    id: 'wielki_belt',
    name: 'Wielki Bełt',
    enName: 'Great Belt',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 55.3,
    lng: 11.0,
    zoom: 7,
    toleranceKm: 150,
    hint: 'Cieśnina Duńska między wyspami Zelandia i Fionia, łącząca Bałtyk z Kattegatem.'
  },
  {
    id: 'maly_belt',
    name: 'Mały Bełt',
    enName: 'Little Belt',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 55.2,
    lng: 9.8,
    zoom: 7,
    toleranceKm: 150,
    hint: 'Najwęższa z Cieśnin Duńskich, między Półwyspem Jutlandzkim a wyspą Fionia.'
  },
  {
    id: 'sund',
    name: 'Sund',
    enName: 'Øresund',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 55.8,
    lng: 12.7,
    zoom: 7,
    toleranceKm: 150,
    hint: 'Cieśnina między Zelandią (Dania) a Skanią (Szwecja), nad którą leżą Kopenhaga i Malmö.'
  },
  {
    id: 'kaletanska',
    name: 'Kaletańska',
    enName: 'Strait of Dover',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 51.0,
    lng: 1.45,
    zoom: 7,
    toleranceKm: 180,
    hint: 'Najwęższa część kanału La Manche między Wielką Brytanią (Dover) a Francją (Calais).'
  },
  {
    id: 'bosfor',
    name: 'Bosfor',
    enName: 'Bosphorus',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 41.12,
    lng: 29.08,
    zoom: 8,
    toleranceKm: 180,
    hint: 'Cieśnina w Turcji (Stambuł) łącząca Morze Czarne z Morzem Marmara, granica Europy i Azji.'
  },
  {
    id: 'magellena',
    name: 'Magellena',
    enName: 'Strait of Magellan',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: -53.5,
    lng: -70.8,
    zoom: 6,
    toleranceKm: 280,
    hint: 'Cieśnina na południu Ameryki Południowej między kontynentem a Ziemią Ognistą, łącząca Atlantyk z Pacyfikiem.'
  },
  {
    id: 'gibraltar',
    name: 'Gibraltar',
    enName: 'Strait of Gibraltar',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 35.96,
    lng: -5.6,
    zoom: 7,
    toleranceKm: 180,
    hint: 'Cieśnina między Półwyspem Iberyjskim a Afryką, łącząca Ocean Atlantycki z Morzem Śródziemnym.'
  },
  {
    id: 'singapurska',
    name: 'Singapurska',
    enName: 'Singapore Strait',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 1.2,
    lng: 103.8,
    zoom: 7,
    toleranceKm: 180,
    hint: 'Cieśnina między Singapurem a indonezyjskimi wyspami Riau, łącząca Cieśninę Malakka z Morzem Południowochińskim.'
  },
  {
    id: 'malakka',
    name: 'Malakka',
    enName: 'Strait of Malacca',
    category: 'ciesniny',
    subcategory: 'Cieśniny',
    lat: 2.5,
    lng: 101.2,
    zoom: 6,
    toleranceKm: 320,
    hint: 'Długa cieśnina między Półwyspem Malajskim a Sumatrą, łącząca Ocean Indyjski z Pacyfikiem.'
  },

  // Rowy oceaniczne (4)
  {
    id: 'marianski',
    name: 'Mariański',
    enName: 'Mariana Trench',
    category: 'rowy',
    subcategory: 'Rowy oceaniczne',
    lat: 11.35,
    lng: 142.2,
    zoom: 4,
    toleranceKm: 600,
    hint: 'Najgłębszy rów oceaniczny na Ziemi (Głębia Challengera ~11 tys. m) na zachodnim Pacyfiku.'
  },
  {
    id: 'kurylsko_kamczacki',
    name: 'Kurylsko-Kamczacki',
    enName: 'Kuril-Kamchatka Trench',
    category: 'rowy',
    subcategory: 'Rowy oceaniczne',
    lat: 47.0,
    lng: 155.0,
    zoom: 4,
    toleranceKm: 650,
    hint: 'Rów oceaniczny w północno-zachodnim Pacyfiku wzdłuż Wysp Kurylskich i Kamczatki.'
  },
  {
    id: 'filipinski',
    name: 'Filipiński',
    enName: 'Philippine Trench',
    category: 'rowy',
    subcategory: 'Rowy oceaniczne',
    lat: 10.5,
    lng: 126.8,
    zoom: 5,
    toleranceKm: 550,
    hint: 'Rów oceaniczny na wschód od Filipin w zachodniej części Oceanu Spokojnego.'
  },
  {
    id: 'japonski',
    name: 'Japoński',
    enName: 'Japan Trench',
    category: 'rowy',
    subcategory: 'Rowy oceaniczne',
    lat: 38.5,
    lng: 144.0,
    zoom: 5,
    toleranceKm: 550,
    hint: 'Rów oceaniczny na wschód od japońskiej wyspy Honsiu.'
  }
];
