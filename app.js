// === i18n Dictionary ===
const I18N = {
  pl: {
    appTitle: 'Obiekty geograficzne świata',
    appSubtitle: '63 obiekty z zestawienia • Nauka i Test na mapie',
    modeTeach: 'Tryb nauki',
    modeTest: 'Tryb testu',
    layerGoogleMap: 'Google Maps',
    layerGoogleSat: 'Google Satelita (bez nazw)',
    layerGoogleHybrid: 'Google Hybryda',
    layerGoogleTerrain: 'Google Teren',
    layerNoLabels: 'Mapa bez nazw (Quiz)',
    searchPlaceholder: 'Szukaj obiektu...',
    catAll: 'Wszystkie (63)',
    catSeas: 'Morza i zatoki',
    catRivers: 'Rzeki',
    catLakes: 'Jeziora',
    catStraits: 'Cieśniny',
    catTrenches: 'Rowy oceaniczne',
    openGmaps: 'Otwórz w Google Maps',
    resetView: 'Cały świat',
    testSetupTitle: 'Konfiguracja testu',
    testSetupDesc: 'Wybierz kategorię i liczbę pytań. Podczas testu kliknij na mapie miejsce, w którym znajduje się wskazany obiekt.',
    categoryLabel: 'Kategoria:',
    countLabel: 'Liczba pytań:',
    startTest: 'Rozpocznij test',
    whereIs: 'Gdzie znajduje się:',
    clickMapPrompt: 'Kliknij na mapie, aby postawić pinezkę, a następnie zatwierdź wybór.',
    checkAnswer: 'Sprawdź odpowiedź',
    nextQuestion: 'Następne pytanie →',
    finishTest: 'Zobacz wynik →',
    quitTest: 'Zakończ test',
    summaryTitle: 'Podsumowanie testu',
    totalPoints: 'Punkty',
    accuracy: 'Trafność',
    avgDistance: 'Śr. błąd',
    retryMissed: 'Powtórz błędne',
    newTest: 'Nowy test',
    reviewAnswers: 'Przegląd odpowiedzi',
    questionOf: (i, n) => `Pytanie ${i} / ${n}`,
    pts: (p) => `${p} pkt`,
    statusOk: '✓ Trafienie!',
    statusClose: '≈ Blisko!',
    statusMiss: '✕ Pudło',
    distText: (km) => `Odległość od celu: ${km.toLocaleString('pl-PL')} km`,
    bannerClickMap: 'Kliknij na mapie, gdzie znajduje się szukany obiekt',
    noResults: 'Brak obiektów pasujących do wyszukiwania.'
  },
  en: {
    appTitle: 'World Geography Features',
    appSubtitle: '63 features from list • Teaching & Map Test',
    modeTeach: 'Teaching Mode',
    modeTest: 'Test Mode',
    layerGoogleMap: 'Google Maps',
    layerGoogleSat: 'Google Satellite (no labels)',
    layerGoogleHybrid: 'Google Hybrid',
    layerGoogleTerrain: 'Google Terrain',
    layerNoLabels: 'Map without labels (Quiz)',
    searchPlaceholder: 'Search feature...',
    catAll: 'All (63)',
    catSeas: 'Seas & Gulfs',
    catRivers: 'Rivers',
    catLakes: 'Lakes',
    catStraits: 'Straits',
    catTrenches: 'Ocean Trenches',
    openGmaps: 'Open in Google Maps',
    resetView: 'World View',
    testSetupTitle: 'Test Setup',
    testSetupDesc: 'Choose a category and question count. During the test, click on the map where the requested feature is located.',
    categoryLabel: 'Category:',
    countLabel: 'Number of questions:',
    startTest: 'Start Test',
    whereIs: 'Where is:',
    clickMapPrompt: 'Click on the map to place your pin, then confirm your answer.',
    checkAnswer: 'Check Answer',
    nextQuestion: 'Next Question →',
    finishTest: 'See Results →',
    quitTest: 'Quit Test',
    summaryTitle: 'Test Summary',
    totalPoints: 'Points',
    accuracy: 'Accuracy',
    avgDistance: 'Avg Error',
    retryMissed: 'Retry Missed',
    newTest: 'New Test',
    reviewAnswers: 'Review Answers',
    questionOf: (i, n) => `Question ${i} / ${n}`,
    pts: (p) => `${p} pts`,
    statusOk: '✓ Exact!',
    statusClose: '≈ Close!',
    statusMiss: '✕ Miss',
    distText: (km) => `Distance from target: ${km.toLocaleString('en-US')} km`,
    bannerClickMap: 'Click on the map to mark the location',
    noResults: 'No matching features found.'
  }
};

const CAT_COLORS = {
  morza: '#38bdf8',
  rzeki: '#60a5fa',
  jeziora: '#2dd4bf',
  ciesniny: '#fbbf24',
  rowy: '#c084fc'
};

// === State ===
let lang = 'pl';
let currentMode = 'teach'; // 'teach' | 'test'
let activeCat = 'all';
let searchQuery = '';
let selectedPlaceId = null;

// Map & Layers
let map;
let tileLayers = {};
let currentTileKey = 'google_map';
let teachLayerGroup;
let testLayerGroup;
const teachMarkers = new Map();

// Test State
let testQuestions = [];
let testIndex = 0;
let testScore = 0;
let testResults = [];
let currentGuessLatLng = null;
let guessMarker = null;
let answerRevealed = false;

// === Initialization ===
document.addEventListener('DOMContentLoaded', () => {
  initMap();
  bindEvents();
  renderTeachList();
  renderTeachMarkers();
  applyLanguage();
});

function initMap() {
  map = L.map('map', {
    center: [25, 15],
    zoom: 2,
    minZoom: 2,
    maxZoom: 12,
    worldCopyJump: true
  });

  tileLayers = {
    google_map: L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Maps',
      maxZoom: 20
    }),
    google_sat: L.tileLayer('https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Satellite',
      maxZoom: 20
    }),
    google_hybrid: L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Hybrid',
      maxZoom: 20
    }),
    google_terrain: L.tileLayer('https://mt1.google.com/vt/lyrs=p&x={x}&y={y}&z={z}', {
      attribution: '&copy; Google Terrain',
      maxZoom: 20
    }),
    nolabels: L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19
    })
  };

  tileLayers[currentTileKey].addTo(map);
  teachLayerGroup = L.layerGroup().addTo(map);
  testLayerGroup = L.layerGroup().addTo(map);

  map.on('click', handleMapClick);
}

function setMapLayer(key) {
  if (!tileLayers[key] || key === currentTileKey) return;
  map.removeLayer(tileLayers[currentTileKey]);
  currentTileKey = key;
  tileLayers[currentTileKey].addTo(map);
  document.getElementById('mapLayerSelect').value = key;
}

// === Event Binding ===
function bindEvents() {
  document.getElementById('btnModeTeach').addEventListener('click', () => switchMode('teach'));
  document.getElementById('btnModeTest').addEventListener('click', () => switchMode('test'));
  document.getElementById('mapLayerSelect').addEventListener('change', (e) => setMapLayer(e.target.value));
  document.getElementById('btnLangToggle').addEventListener('click', () => {
    lang = lang === 'pl' ? 'en' : 'pl';
    applyLanguage();
  });

  // Teaching Mode
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderTeachList();
    renderTeachMarkers();
  });

  document.getElementById('teachCategoryPills').addEventListener('click', (e) => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    document.querySelectorAll('#teachCategoryPills .pill').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    activeCat = btn.dataset.cat;
    renderTeachList();
    renderTeachMarkers();
  });

  document.getElementById('btnCloseCard').addEventListener('click', () => {
    selectedPlaceId = null;
    document.getElementById('teachSelectedCard').classList.add('hidden');
    highlightActiveListItem();
  });

  document.getElementById('btnZoomReset').addEventListener('click', () => {
    map.flyTo([25, 15], 2, { duration: 0.7 });
  });

  // Test Mode
  document.getElementById('btnStartTest').addEventListener('click', startNewTest);
  document.getElementById('btnSubmitGuess').addEventListener('click', submitGuess);
  document.getElementById('btnNextQuestion').addEventListener('click', nextQuestion);
  document.getElementById('btnQuitTest').addEventListener('click', showTestSetup);
  document.getElementById('btnNewTest').addEventListener('click', showTestSetup);
  document.getElementById('btnRetryMissed').addEventListener('click', retryMissedQuestions);
}

// === Mode Switching ===
function switchMode(mode) {
  currentMode = mode;
  document.getElementById('btnModeTeach').classList.toggle('active', mode === 'teach');
  document.getElementById('btnModeTest').classList.toggle('active', mode === 'test');
  document.getElementById('teachPanel').classList.toggle('hidden', mode !== 'teach');
  document.getElementById('testPanel').classList.toggle('hidden', mode !== 'test');

  if (mode === 'teach') {
    testLayerGroup.clearLayers();
    document.getElementById('mapBanner').classList.add('hidden');
    map.getContainer().style.cursor = '';
    renderTeachMarkers();
  } else {
    teachLayerGroup.clearLayers();
    // Switch away from labeled Google Maps in test mode so names aren't given away
    if (currentTileKey === 'google_map' || currentTileKey === 'google_hybrid' || currentTileKey === 'google_terrain') {
      setMapLayer('google_sat');
    }
    showTestSetup();
  }
}

// === Teaching Mode ===
function getFilteredPlaces() {
  return GEO_PLACES.filter(p => {
    const matchCat = activeCat === 'all' || p.category === activeCat;
    const matchSearch = !searchQuery ||
      p.name.toLowerCase().includes(searchQuery) ||
      p.enName.toLowerCase().includes(searchQuery) ||
      p.subcategory.toLowerCase().includes(searchQuery);
    return matchCat && matchSearch;
  });
}

function renderTeachList() {
  const container = document.getElementById('teachList');
  const filtered = getFilteredPlaces();
  container.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted-text';
    empty.style.padding = '12px 4px';
    empty.textContent = I18N[lang].noResults;
    container.appendChild(empty);
    return;
  }

  // Group by subcategory preserving order
  const groups = [];
  const groupMap = new Map();
  filtered.forEach(place => {
    if (!groupMap.has(place.subcategory)) {
      const arr = [];
      groupMap.set(place.subcategory, arr);
      groups.push({ title: place.subcategory, items: arr });
    }
    groupMap.get(place.subcategory).push(place);
  });

  groups.forEach(group => {
    const h = document.createElement('div');
    h.className = 'group-heading';
    h.textContent = group.title;
    container.appendChild(h);

    group.items.forEach(place => {
      const btn = document.createElement('button');
      btn.className = 'place-item' + (place.id === selectedPlaceId ? ' active' : '');
      btn.dataset.id = place.id;

      const label = document.createElement('span');
      label.textContent = lang === 'en' ? `${place.name} (${place.enName})` : place.name;

      const dot = document.createElement('span');
      dot.className = 'place-dot';
      dot.style.background = CAT_COLORS[place.category];

      btn.appendChild(label);
      btn.appendChild(dot);
      btn.addEventListener('click', () => selectTeachPlace(place));
      container.appendChild(btn);
    });
  });
}

function renderTeachMarkers() {
  if (currentMode !== 'teach') return;
  teachLayerGroup.clearLayers();
  teachMarkers.clear();

  const filtered = getFilteredPlaces();
  filtered.forEach(place => {
    const color = CAT_COLORS[place.category];
    const isSelected = place.id === selectedPlaceId;

    if (isSelected) {
      // Red outline around the selected place
      L.circle([place.lat, place.lng], {
        radius: place.toleranceKm * 550,
        color: '#ef4444',
        weight: 3.5,
        fillColor: '#ef4444',
        fillOpacity: 0.14
      }).addTo(teachLayerGroup);
    }

    const marker = L.circleMarker([place.lat, place.lng], {
      radius: isSelected ? 11 : 7,
      color: isSelected ? '#ef4444' : '#ffffff',
      weight: isSelected ? 3.5 : 1.5,
      fillColor: isSelected ? '#ef4444' : color,
      fillOpacity: 0.95
    });

    const tooltipText = lang === 'en' ? `${place.name} (${place.enName})` : place.name;
    marker.bindTooltip(tooltipText, {
      permanent: isSelected,
      direction: 'top',
      offset: [0, -8],
      className: 'geo-tooltip'
    });

    marker.on('click', () => selectTeachPlace(place));
    marker.addTo(teachLayerGroup);
    teachMarkers.set(place.id, marker);
  });
}

function selectTeachPlace(place) {
  selectedPlaceId = place.id;
  highlightActiveListItem();
  renderTeachMarkers();

  map.flyTo([place.lat, place.lng], place.zoom, { duration: 0.8 });

  const card = document.getElementById('teachSelectedCard');
  card.classList.remove('hidden');

  const badge = document.getElementById('selectedBadge');
  badge.className = `badge cat-${place.category}`;
  badge.textContent = place.subcategory;

  document.getElementById('selectedName').textContent =
    lang === 'en' ? `${place.name} — ${place.enName}` : place.name;
  document.getElementById('selectedHint').textContent = place.hint;

  const gmapsUrl = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
  document.getElementById('selectedGmapsLink').href = gmapsUrl;
}

function highlightActiveListItem() {
  document.querySelectorAll('.place-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === selectedPlaceId);
  });
}

// === Test Mode ===
function showTestSetup() {
  testLayerGroup.clearLayers();
  document.getElementById('mapBanner').classList.add('hidden');
  map.getContainer().style.cursor = '';

  document.getElementById('testSetup').classList.remove('hidden');
  document.getElementById('testActive').classList.add('hidden');
  document.getElementById('testSummary').classList.add('hidden');
  map.setView([25, 15], 2);
}

function startNewTest() {
  const cat = document.getElementById('testCategorySelect').value;
  const countVal = document.getElementById('testCountSelect').value;

  let pool = GEO_PLACES.filter(p => cat === 'all' || p.category === cat);
  pool = shuffleArray([...pool]);

  if (countVal !== 'all') {
    const n = parseInt(countVal, 10);
    pool = pool.slice(0, Math.min(n, pool.length));
  }

  runQuizWithQuestions(pool);
}

function retryMissedQuestions() {
  const missed = testResults
    .filter(r => r.status === 'miss')
    .map(r => r.place);
  if (missed.length === 0) return;
  runQuizWithQuestions(shuffleArray([...missed]));
}

function runQuizWithQuestions(questions) {
  testQuestions = questions;
  testIndex = 0;
  testScore = 0;
  testResults = [];

  document.getElementById('testSetup').classList.add('hidden');
  document.getElementById('testSummary').classList.add('hidden');
  document.getElementById('testActive').classList.remove('hidden');

  loadQuestion();
}

function loadQuestion() {
  const place = testQuestions[testIndex];
  answerRevealed = false;
  currentGuessLatLng = null;
  guessMarker = null;
  testLayerGroup.clearLayers();

  const t = I18N[lang];
  document.getElementById('testProgressText').textContent = t.questionOf(testIndex + 1, testQuestions.length);
  document.getElementById('testScoreText').textContent = t.pts(testScore);
  const pct = ((testIndex) / testQuestions.length) * 100;
  document.getElementById('testProgressFill').style.width = `${Math.max(5, pct)}%`;

  const catBadge = document.getElementById('questionCategory');
  catBadge.className = `badge cat-${place.category}`;
  catBadge.textContent = place.subcategory;

  document.getElementById('questionTarget').textContent =
    lang === 'en' ? `${place.name} (${place.enName})` : place.name;

  document.getElementById('testFeedback').classList.add('hidden');
  document.getElementById('btnSubmitGuess').classList.remove('hidden');
  document.getElementById('btnSubmitGuess').disabled = true;
  document.getElementById('btnNextQuestion').classList.add('hidden');

  const banner = document.getElementById('mapBanner');
  banner.textContent = t.bannerClickMap;
  banner.classList.remove('hidden');

  map.getContainer().style.cursor = 'crosshair';
  map.flyTo([25, 15], 2, { duration: 0.5 });
}

function handleMapClick(e) {
  if (currentMode !== 'test') return;
  if (document.getElementById('testActive').classList.contains('hidden')) return;
  if (answerRevealed) return;

  currentGuessLatLng = e.latlng;
  if (guessMarker) {
    guessMarker.setLatLng(currentGuessLatLng);
  } else {
    guessMarker = L.circleMarker(currentGuessLatLng, {
      radius: 9,
      color: '#ffffff',
      weight: 2.5,
      fillColor: '#f59e0b',
      fillOpacity: 1
    }).addTo(testLayerGroup);
  }

  document.getElementById('btnSubmitGuess').disabled = false;
}

function submitGuess() {
  if (!currentGuessLatLng || answerRevealed) return;
  answerRevealed = true;
  map.getContainer().style.cursor = '';
  document.getElementById('mapBanner').classList.add('hidden');

  const place = testQuestions[testIndex];
  const distKm = Math.round(haversineKm(
    currentGuessLatLng.lat,
    currentGuessLatLng.lng,
    place.lat,
    place.lng
  ));

  const tol = place.toleranceKm;
  let status, points;
  if (distKm <= tol) {
    status = 'ok';
    points = Math.round(1000 - (distKm / tol) * 200);
  } else if (distKm <= tol * 2.2) {
    status = 'close';
    const ratio = (distKm - tol) / (tol * 1.2);
    points = Math.round(700 - ratio * 400);
  } else {
    status = 'miss';
    points = Math.max(0, Math.round(250 - (distKm - tol * 2.2) / 15));
  }

  testScore += points;
  testResults.push({
    place,
    guessLatLng: currentGuessLatLng,
    distKm,
    status,
    points
  });

  // Draw true location & connecting line
  const trueLatLng = L.latLng(place.lat, place.lng);
  L.circle([place.lat, place.lng], {
    radius: tol * 1000,
    color: '#10b981',
    weight: 1,
    fillColor: '#10b981',
    fillOpacity: 0.1
  }).addTo(testLayerGroup);

  const trueMarker = L.circleMarker(trueLatLng, {
    radius: 9,
    color: '#ffffff',
    weight: 2.5,
    fillColor: '#10b981',
    fillOpacity: 1
  }).addTo(testLayerGroup);

  trueMarker.bindTooltip(place.name, {
    permanent: true,
    direction: 'top',
    offset: [0, -8],
    className: 'geo-tooltip'
  });

  L.polyline([currentGuessLatLng, trueLatLng], {
    color: '#f8fafc',
    weight: 2,
    dashArray: '6, 6',
    opacity: 0.85
  }).addTo(testLayerGroup);

  const bounds = L.latLngBounds([currentGuessLatLng, trueLatLng]);
  map.fitBounds(bounds.pad(0.35), { maxZoom: 7, duration: 0.6 });

  // Update Feedback UI
  const t = I18N[lang];
  const fb = document.getElementById('testFeedback');
  fb.className = `feedback-box ${status}`;
  fb.classList.remove('hidden');

  document.getElementById('feedbackStatus').textContent =
    status === 'ok' ? t.statusOk : status === 'close' ? t.statusClose : t.statusMiss;
  document.getElementById('feedbackPoints').textContent = `+${t.pts(points)}`;
  document.getElementById('feedbackDistance').textContent = t.distText(distKm);
  document.getElementById('feedbackHint').textContent = place.hint;

  document.getElementById('testScoreText').textContent = t.pts(testScore);
  document.getElementById('btnSubmitGuess').classList.add('hidden');

  const nextBtn = document.getElementById('btnNextQuestion');
  nextBtn.textContent = testIndex + 1 >= testQuestions.length ? t.finishTest : t.nextQuestion;
  nextBtn.classList.remove('hidden');
}

function nextQuestion() {
  testIndex++;
  if (testIndex >= testQuestions.length) {
    showSummary();
  } else {
    loadQuestion();
  }
}

function showSummary() {
  testLayerGroup.clearLayers();
  document.getElementById('testActive').classList.add('hidden');
  document.getElementById('testSummary').classList.remove('hidden');

  const total = testResults.length;
  const goodCount = testResults.filter(r => r.status === 'ok' || r.status === 'close').length;
  const accuracy = total > 0 ? Math.round((goodCount / total) * 100) : 0;
  const avgDist = total > 0
    ? Math.round(testResults.reduce((sum, r) => sum + r.distKm, 0) / total)
    : 0;

  document.getElementById('sumScore').textContent = testScore.toLocaleString();
  document.getElementById('sumAccuracy').textContent = `${accuracy}%`;
  document.getElementById('sumAvgDist').textContent = `${avgDist} km`;

  const missedCount = testResults.filter(r => r.status === 'miss').length;
  const retryBtn = document.getElementById('btnRetryMissed');
  retryBtn.classList.toggle('hidden', missedCount === 0);

  const list = document.getElementById('summaryList');
  list.innerHTML = '';
  testResults.forEach((res) => {
    const item = document.createElement('div');
    item.className = 'summary-item';

    const left = document.createElement('span');
    const icon = res.status === 'ok' ? '🟢' : res.status === 'close' ? '🟡' : '🔴';
    left.textContent = `${icon} ${res.place.name}`;

    const right = document.createElement('span');
    right.className = 'muted-text';
    right.textContent = `${res.distKm} km`;

    item.appendChild(left);
    item.appendChild(right);
    item.addEventListener('click', () => inspectResultOnMap(res));
    list.appendChild(item);
  });

  map.setView([25, 15], 2);
}

function inspectResultOnMap(res) {
  testLayerGroup.clearLayers();
  const trueLatLng = L.latLng(res.place.lat, res.place.lng);

  L.circleMarker(res.guessLatLng, {
    radius: 8,
    color: '#ffffff',
    weight: 2,
    fillColor: '#f59e0b',
    fillOpacity: 1
  }).addTo(testLayerGroup);

  L.circleMarker(trueLatLng, {
    radius: 9,
    color: '#ffffff',
    weight: 2.5,
    fillColor: '#10b981',
    fillOpacity: 1
  }).bindTooltip(res.place.name, { permanent: true, direction: 'top', className: 'geo-tooltip' })
    .addTo(testLayerGroup);

  L.polyline([res.guessLatLng, trueLatLng], {
    color: '#f8fafc',
    weight: 2,
    dashArray: '6, 6'
  }).addTo(testLayerGroup);

  map.fitBounds(L.latLngBounds([res.guessLatLng, trueLatLng]).pad(0.35), { maxZoom: 7 });
}

// === Language ===
function applyLanguage() {
  const t = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (typeof t[key] === 'string') {
      el.textContent = t[key];
    }
  });
  document.getElementById('searchInput').placeholder = t.searchPlaceholder;
  renderTeachList();
  renderTeachMarkers();
}

// === Helpers ===
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
