// ===== History Module =====
function renderHistory() {
  const container = document.getElementById('historyList');
  const countEl = document.getElementById('historyCount');
  if (!container) return;

  const history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
  if (countEl) countEl.textContent = history.length;

  if (history.length === 0) {
    container.innerHTML = '<div class="history-empty"><p style="font-size:2.5rem;margin-bottom:1rem">📋</p><h3>No diagnoses yet</h3><p>Upload a leaf photo in the Scanner to get started</p></div>';
    return;
  }

  container.innerHTML = history.map(h => `
    <div class="history-item">
      <img src="${h.thumbnail}" alt="${h.disease}" class="history-thumb">
      <div class="history-info">
        <h4>${h.emoji} ${h.disease}</h4>
        <span class="meta">${h.crop} · ${h.confidence}% confidence · ${new Date(h.timestamp).toLocaleString()}</span>
      </div>
      <div class="history-actions">
        <span class="severity-badge severity-${h.severity}" style="font-size:0.7rem">${getSeverityLabel(h.severity)}</span>
        <button class="btn btn-icon btn-outline" onclick="deleteHistoryItem(${h.id})" title="Delete">🗑️</button>
      </div>
    </div>
  `).join('');
}

function deleteHistoryItem(id) {
  let history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
  history = history.filter(h => h.id !== id);
  localStorage.setItem('cropDiagnosisHistory', JSON.stringify(history));
  renderHistory();
  showToast('Entry removed');
}

function clearAllHistory() {
  if (!confirm('Clear all diagnosis history?')) return;
  localStorage.removeItem('cropDiagnosisHistory');
  renderHistory();
  if (typeof refreshMap === 'function') refreshMap();
  showToast('History cleared');
}

function exportHistory() {
  const history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
  if (history.length === 0) { showToast('No data to export', 'error'); return; }
  const csv = 'Date,Crop,Disease,Severity,Confidence,Latitude,Longitude\n' +
    history.map(h => `${h.timestamp},${h.crop},${h.disease},${h.severity},${h.confidence}%,${h.lat||''},${h.lng||''}`).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'crop_diagnosis_history.csv';
  a.click(); showToast('History exported as CSV');
}

document.addEventListener('DOMContentLoaded', () => renderHistory());
