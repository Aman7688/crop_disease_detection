// ===== Map Module =====
let map = null;

function initMap() {
  const container = document.getElementById('outbreakMap');
  if (!container || map) return;

  map = L.map('outbreakMap', { zoomControl: false }).setView([20, 78], 4);

  L.tileLayer('https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://stadiamaps.com/">Stadia</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://openstreetmap.org">OSM</a>',
    maxZoom: 18
  }).addTo(map);

  L.control.zoom({ position: 'topright' }).addTo(map);
  refreshMap();
}

function refreshMap() {
  if (!map) return;

  // Clear existing markers
  map.eachLayer(layer => { if (layer instanceof L.Marker || layer instanceof L.CircleMarker) map.removeLayer(layer); });

  const history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
  const geoEntries = history.filter(h => h.lat && h.lng);

  // Update stats
  const totalEl = document.getElementById('mapTotal');
  const regionsEl = document.getElementById('mapRegions');
  const criticalEl = document.getElementById('mapCritical');
  if (totalEl) totalEl.textContent = geoEntries.length;
  if (regionsEl) {
    const unique = new Set(geoEntries.map(e => `${Math.round(e.lat)},${Math.round(e.lng)}`));
    regionsEl.textContent = unique.size;
  }
  if (criticalEl) criticalEl.textContent = geoEntries.filter(e => e.severity === 'critical').length;

  const severityColors = { none: '#10b981', medium: '#f59e0b', high: '#f97316', critical: '#ef4444' };

  geoEntries.forEach(entry => {
    const color = severityColors[entry.severity] || '#6b7280';
    const marker = L.circleMarker([entry.lat, entry.lng], {
      radius: 9, fillColor: color, color: '#fff', weight: 1.5,
      fillOpacity: 0.85
    }).addTo(map);

    marker.bindPopup(`
      <div style="font-family:Inter,sans-serif;min-width:160px">
        <strong>${entry.emoji} ${entry.disease}</strong><br>
        <span style="color:#888">${entry.crop} · ${new Date(entry.timestamp).toLocaleDateString()}</span><br>
        <span style="color:${color};font-weight:600">${getSeverityLabel(entry.severity)} · ${entry.confidence}%</span>
      </div>
    `);
  });

  // Add some demo points if no data
  if (geoEntries.length === 0) {
    const demoPoints = [
      { lat: 28.6, lng: 77.2, disease: 'Late Blight', crop: 'Tomato', severity: 'critical', emoji: '🍅' },
      { lat: 19.1, lng: 72.9, disease: 'Brown Spot', crop: 'Rice', severity: 'high', emoji: '🍚' },
      { lat: 13.0, lng: 77.6, disease: 'Leaf Rust', crop: 'Wheat', severity: 'high', emoji: '🌾' },
      { lat: 22.6, lng: 88.4, disease: 'Blast', crop: 'Rice', severity: 'critical', emoji: '🍚' },
      { lat: 26.8, lng: 81.0, disease: 'Early Blight', crop: 'Potato', severity: 'medium', emoji: '🥔' }
    ];
    demoPoints.forEach(p => {
      const color = severityColors[p.severity] || '#6b7280';
      L.circleMarker([p.lat, p.lng], { radius: 9, fillColor: color, color: '#fff', weight: 1.5, fillOpacity: 0.85 })
        .addTo(map)
        .bindPopup(`<div style="font-family:Inter,sans-serif"><strong>${p.emoji} ${p.disease}</strong><br><span style="color:#888">${p.crop} · Demo Data</span><br><span style="color:${color};font-weight:600">${getSeverityLabel(p.severity)}</span></div>`);
    });
    if (totalEl) totalEl.textContent = '5';
    if (regionsEl) regionsEl.textContent = '5';
    if (criticalEl) criticalEl.textContent = '2';
  }
}

// Initialize map when section becomes visible
document.addEventListener('DOMContentLoaded', () => {
  const mapSection = document.getElementById('map');
  if (!mapSection) return;
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { initMap(); observer.disconnect(); }
  }, { threshold: 0.1 });
  observer.observe(mapSection);
});
