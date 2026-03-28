// Estado
let isOptimized = false;
const cache = {};

// Referencias al DOM
const searchInput     = document.getElementById('search-input');
const resultsList     = document.getElementById('results-list');
const btnClearCache   = document.getElementById('btn-clear-cache');
const statTime        = document.getElementById('stat-time');
const statCount       = document.getElementById('stat-count');
const statSource      = document.getElementById('stat-source');
const statCacheSize   = document.getElementById('stat-cache-size');
const infoBox         = document.getElementById('info-box');
const modeDropdown    = document.getElementById('mode-dropdown');
const dropdownTrigger = document.getElementById('dropdown-trigger');
const dropdownLabel   = document.getElementById('dropdown-label');
const dropdownOptions = document.querySelectorAll('.dropdown-option');

// Búsqueda sin optimización
function searchUnoptimized(query) {
  const queryLower = query.toLowerCase();
  const results = students.filter(name => name.toLowerCase().includes(queryLower));
  return { results, source: 'Lista completa' };
}

// Búsqueda optimizada con memoización
function searchOptimized(query) {
  const queryLower = query.toLowerCase();
  let results, source;

  if (cache[queryLower] !== undefined) {
    results = cache[queryLower];
    source  = 'Cache exacto';
  } else {
    let bestPrefix = '';
    let cachedList = null;

    for (const cachedKey in cache) {
      if (queryLower.startsWith(cachedKey) && cachedKey.length > bestPrefix.length) {
        bestPrefix = cachedKey;
        cachedList = cache[cachedKey];
      }
    }

    if (cachedList !== null) {
      results = cachedList.filter(name => name.toLowerCase().includes(queryLower));
      source  = `Incremental desde "${bestPrefix}" (${cachedList.length} elem.)`;
    } else {
      results = students.filter(name => name.toLowerCase().includes(queryLower));
      source  = 'Lista completa (primer acceso)';
    }

    cache[queryLower] = results;
  }

  return { results, source };
}

// Renderizado de resultados
const MAX_VISIBLE = 60;

function renderResults(results) {
  resultsList.innerHTML = '';

  if (results.length === 0) {
    resultsList.innerHTML = '<li class="no-results">Sin resultados para esta búsqueda.</li>';
    return;
  }

  const fragment = document.createDocumentFragment();
  results.slice(0, MAX_VISIBLE).forEach(name => {
    const li = document.createElement('li');
    li.textContent = name;
    fragment.appendChild(li);
  });
  resultsList.appendChild(fragment);

  if (results.length > MAX_VISIBLE) {
    const li = document.createElement('li');
    li.className   = 'more-results';
    li.textContent = `… y ${results.length - MAX_VISIBLE} resultados más`;
    resultsList.appendChild(li);
  }
}

// Estadísticas
function updateStats(searchTime, count, source) {
  statTime.textContent      = `${searchTime.toFixed(4)} ms`;
  statCount.textContent     = count;
  statCacheSize.textContent = Object.keys(cache).length;
  statSource.textContent    = source;
  statSource.className      = 'badge';

  if (source.startsWith('Cache exacto')) {
    statSource.classList.add('badge-hit');
    infoBox.textContent = 'El resultado se recuperó del cache al instante. No se recorrió ningún elemento.';
  } else if (source.startsWith('Incremental')) {
    statSource.classList.add('badge-incremental');
    infoBox.textContent = `Optimización incremental activa: solo se filtraron los ${source.match(/\d+/)?.[0] ?? '?'} elementos del cache previo en lugar de los ${students.length} totales.`;
  } else if (source === 'Lista completa') {
    statSource.classList.add('badge-full');
    infoBox.textContent = `Búsqueda sin optimización: se recorrieron los ${students.length} estudiantes completos.`;
  } else {
    statSource.classList.add('badge-full');
    infoBox.textContent = `Primera búsqueda en modo optimizado: se recorrieron los ${students.length} estudiantes y el resultado quedó guardado en cache.`;
  }
}

// Handler de búsqueda
function handleSearch() {
  const inputText = searchInput.value;

  if (inputText.trim() === '') {
    resultsList.innerHTML  = '';
    statTime.textContent   = '—';
    statCount.textContent  = '—';
    statSource.textContent = '—';
    statSource.className   = 'badge';
    statCacheSize.textContent = Object.keys(cache).length;
    infoBox.textContent    = '';
    return;
  }

  const startTime = performance.now();
  let results, source;

  if (!isOptimized) {
    ({ results, source } = searchUnoptimized(inputText));
  } else {
    ({ results, source } = searchOptimized(inputText));
  }

  const searchTime = performance.now() - startTime;
  renderResults(results);
  updateStats(searchTime, results.length, source);
}

// Control de modo y dropdown
function setMode(optimized) {
  isOptimized = optimized;
  modeDropdown.className    = `dropdown ${optimized ? 'mode-optimized' : 'mode-unoptimized'}`;
  dropdownLabel.textContent = optimized ? 'Con memoización' : 'Sin optimización';
  dropdownOptions.forEach(option => {
    option.classList.toggle('active', option.dataset.value === (optimized ? 'optimized' : 'unoptimized'));
  });
  if (searchInput.value.trim()) handleSearch();
}

dropdownTrigger.addEventListener('click', () => {
  modeDropdown.classList.toggle('open');
});

dropdownOptions.forEach(option => {
  option.addEventListener('click', () => {
    setMode(option.dataset.value === 'optimized');
    modeDropdown.classList.remove('open');
  });
});

document.addEventListener('click', event => {
  if (!modeDropdown.contains(event.target)) modeDropdown.classList.remove('open');
});

// Limpiar cache
function clearCache() {
  for (const key in cache) delete cache[key];
  statCacheSize.textContent = 0;
  if (searchInput.value.trim() && isOptimized) handleSearch();
}

// Event listeners
searchInput.addEventListener('input', handleSearch);
btnClearCache.addEventListener('click', clearCache);

// Inicialización
setMode(false);
