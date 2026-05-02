// ===== Scanner Module =====
(function() {
  let currentImageData = null;
  let isScanning = false;

  document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('uploadPreview');
    const scanBtn = document.getElementById('scanBtn');
    const cameraBtn = document.getElementById('cameraBtn');
    const resetBtn = document.getElementById('resetBtn');
    const scanOverlay = document.getElementById('scanOverlay');

    if (!uploadZone) return;

    // Drag & drop
    uploadZone.addEventListener('dragover', e => { e.preventDefault(); uploadZone.classList.add('drag-over'); });
    uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
    uploadZone.addEventListener('drop', e => {
      e.preventDefault(); uploadZone.classList.remove('drag-over');
      if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
    });

    // Click to upload
    uploadZone.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      fileInput.click();
    });
    fileInput.addEventListener('change', e => { if (e.target.files.length) handleFile(e.target.files[0]); });

    // Camera
    cameraBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const video = document.createElement('video');
        video.srcObject = stream; video.autoplay = true;

        const modal = document.getElementById('diseaseModal');
        modal.querySelector('.modal').innerHTML = `
          <button class="modal-close" onclick="closeDiseaseModal()">&times;</button>
          <h3 style="margin-bottom:1rem">📷 Camera Capture</h3>
          <div id="cameraView" style="border-radius:var(--radius-md);overflow:hidden;margin-bottom:1rem"></div>
          <button class="btn btn-primary" id="captureBtn" style="width:100%">📸 Capture Photo</button>
        `;
        document.getElementById('cameraView').appendChild(video);
        modal.classList.add('active');

        document.getElementById('captureBtn').addEventListener('click', () => {
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth; canvas.height = video.videoHeight;
          canvas.getContext('2d').drawImage(video, 0, 0);
          stream.getTracks().forEach(t => t.stop());
          modal.classList.remove('active');
          const dataUrl = canvas.toDataURL('image/jpeg');
          loadImageFromDataUrl(dataUrl);
        });

        modal.querySelector('.modal-close').addEventListener('click', () => {
          stream.getTracks().forEach(t => t.stop());
        });
      } catch (err) {
        showToast('Camera access denied or not available', 'error');
      }
    });

    // Scan
    scanBtn.addEventListener('click', e => { e.stopPropagation(); startScan(); });

    // Reset
    resetBtn.addEventListener('click', e => {
      e.stopPropagation();
      preview.style.display = 'none';
      document.getElementById('uploadPlaceholder').style.display = '';
      document.querySelector('.upload-actions').style.display = 'none';
      document.getElementById('resultsContent').innerHTML = `
        <div class="results-placeholder"><div class="icon">🔬</div><h3>Awaiting Analysis</h3><p>Upload or capture a leaf photo to begin diagnosis</p></div>
      `;
      currentImageData = null;
    });

    function handleFile(file) {
      if (!file.type.startsWith('image/')) { showToast('Please upload an image file', 'error'); return; }
      const reader = new FileReader();
      reader.onload = e => loadImageFromDataUrl(e.target.result);
      reader.readAsDataURL(file);
    }

    function loadImageFromDataUrl(dataUrl) {
      const img = new Image();
      img.onload = () => {
        preview.src = dataUrl;
        preview.style.display = 'block';
        document.getElementById('uploadPlaceholder').style.display = 'none';
        document.querySelector('.upload-actions').style.display = 'flex';

        // Extract image data for analysis
        const canvas = document.createElement('canvas');
        canvas.width = 224; canvas.height = 224;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, 224, 224);
        currentImageData = ctx.getImageData(0, 0, 224, 224);
      };
      img.src = dataUrl;
    }

    function startScan() {
      if (!currentImageData || isScanning) return;
      isScanning = true;
      scanOverlay.classList.add('active');
      scanBtn.disabled = true;

      // Simulate processing time
      setTimeout(() => {
        const result = classifyFromImageData(currentImageData);
        displayResult(result);
        saveToHistory(result, preview.src);
        scanOverlay.classList.remove('active');
        scanBtn.disabled = false;
        isScanning = false;
      }, 2000 + Math.random() * 1000);
    }

    function displayResult(result) {
      const d = result.disease;
      const pct = Math.round(result.confidence * 100);
      const container = document.getElementById('resultsContent');

      container.innerHTML = `
        <div class="result-card">
          <div class="result-header">
            <span class="result-emoji">${d.emoji}</span>
            <div class="result-title">
              <h3>${d.name}</h3>
              <span class="crop-tag">${d.crop} · <em>${d.scientificName}</em></span>
            </div>
          </div>
          <span class="severity-badge severity-${d.severity}">${getSeverityLabel(d.severity)}</span>
          <div class="confidence-bar">
            <div class="bar-label"><span>Confidence</span><span id="confValue">0%</span></div>
            <div class="bar-track"><div class="bar-fill" id="confBar" style="width:0%"></div></div>
          </div>
          <div class="result-details">
            <h4>Symptoms</h4><p>${d.symptoms}</p>
            <h4>Recommended Treatment</h4>
            <ul>${d.treatment.map(t => `<li>${t}</li>`).join('')}</ul>
            <h4>Prevention</h4><p>${d.prevention}</p>
          </div>
          <div style="margin-top:1.5rem;display:flex;gap:0.8rem;flex-wrap:wrap">
            <button class="btn btn-outline btn-sm" onclick="addToMap()">📍 Add to Map</button>
          </div>
        </div>
      `;

      // Animate confidence bar
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById('confBar').style.width = pct + '%';
          animateCounter('confValue', 0, pct, 1200);
        }, 100);
      });
    }

    window.addToMap = function() {
      if (!navigator.geolocation) { showToast('Geolocation not supported', 'error'); return; }
      navigator.geolocation.getCurrentPosition(pos => {
        const history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
        if (history.length > 0) {
          history[0].lat = pos.coords.latitude;
          history[0].lng = pos.coords.longitude;
          localStorage.setItem('cropDiagnosisHistory', JSON.stringify(history));
          if (typeof refreshMap === 'function') refreshMap();
          showToast('Added to outbreak map');
        }
      }, () => showToast('Location access denied', 'error'));
    };
  });

  function animateCounter(id, start, end, duration) {
    const el = document.getElementById(id);
    if (!el) return;
    const startTime = performance.now();
    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(start + (end - start) * eased) + '%';
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  function saveToHistory(result, imageSrc) {
    const history = JSON.parse(localStorage.getItem('cropDiagnosisHistory') || '[]');
    // Create small thumbnail
    const canvas = document.createElement('canvas');
    canvas.width = 80; canvas.height = 80;
    const img = new Image();
    img.onload = () => {
      canvas.getContext('2d').drawImage(img, 0, 0, 80, 80);
      const entry = {
        id: Date.now(),
        disease: result.disease.name,
        crop: result.disease.crop,
        severity: result.disease.severity,
        confidence: Math.round(result.confidence * 100),
        emoji: result.disease.emoji,
        thumbnail: canvas.toDataURL('image/jpeg', 0.5),
        timestamp: result.timestamp,
        lat: null, lng: null
      };
      history.unshift(entry);
      if (history.length > 50) history.pop();
      localStorage.setItem('cropDiagnosisHistory', JSON.stringify(history));
      if (typeof renderHistory === 'function') renderHistory();
    };
    img.src = imageSrc;
  }
})();
