// ===== App Controller =====
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initParticles();
  initScrollAnimations();
  initDiseaseLibrary();
});

// --- Navigation ---
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const toggle = document.querySelector('.mobile-toggle');
  const links = document.querySelector('.nav-links');
  const navAnchors = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  if (toggle) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  navAnchors.forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });

  // Active section highlighting
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(s => observer.observe(s));
}

// --- Hero Particles ---
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 6 + 2;
    p.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*100}%;animation-duration:${Math.random()*8+6}s;animation-delay:${Math.random()*6}s;`;
    container.appendChild(p);
  }
}

// --- Scroll Animations ---
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// --- Disease Library ---
function initDiseaseLibrary() {
  const grid = document.getElementById('diseaseGrid');
  const searchInput = document.getElementById('diseaseSearch');
  const chipsContainer = document.getElementById('filterChips');
  if (!grid) return;

  let activeFilter = 'all';

  // Build filter chips
  const crops = getAllCrops();
  chipsContainer.innerHTML = `<button class="chip active" data-crop="all">All</button>` +
    crops.map(c => `<button class="chip" data-crop="${c}">${c}</button>`).join('');

  chipsContainer.addEventListener('click', e => {
    if (!e.target.classList.contains('chip')) return;
    chipsContainer.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');
    activeFilter = e.target.dataset.crop;
    renderLibrary();
  });

  searchInput.addEventListener('input', () => renderLibrary());

  function renderLibrary() {
    const query = searchInput.value.toLowerCase();
    let diseases = activeFilter === 'all' ? DISEASE_DATABASE : getDiseasesByCrop(activeFilter);
    if (query) diseases = diseases.filter(d =>
      d.name.toLowerCase().includes(query) || d.crop.toLowerCase().includes(query) || d.symptoms.toLowerCase().includes(query)
    );

    grid.innerHTML = diseases.map(d => `
      <div class="disease-card" onclick="showDiseaseModal(${d.id})">
        <div class="disease-card-header">
          <span class="emoji">${d.emoji}</span>
          <div>
            <h3>${d.name}</h3>
            <span class="crop">${d.crop}</span>
          </div>
          ${d.severity !== 'none' ? `<span class="severity-badge severity-${d.severity}" style="margin-left:auto">${getSeverityLabel(d.severity)}</span>` : '<span class="severity-badge severity-none" style="margin-left:auto">Healthy</span>'}
        </div>
        <p>${d.symptoms}</p>
      </div>
    `).join('');

    if (diseases.length === 0) {
      grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:3rem">No diseases found matching your search.</p>';
    }
  }

  renderLibrary();
}

// --- Disease Modal ---
function showDiseaseModal(id) {
  const d = getDiseaseById(id);
  if (!d) return;
  const backdrop = document.getElementById('diseaseModal');
  backdrop.querySelector('.modal').innerHTML = `
    <button class="modal-close" onclick="closeDiseaseModal()">&times;</button>
    <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem">
      <span style="font-size:3rem">${d.emoji}</span>
      <div>
        <h3 style="font-size:1.3rem">${d.name}</h3>
        <p style="color:var(--text-muted);font-size:0.85rem">${d.crop} · <em>${d.scientificName}</em></p>
      </div>
    </div>
    ${d.severity !== 'none' ? `<span class="severity-badge severity-${d.severity}">${getSeverityLabel(d.severity)}</span>` : '<span class="severity-badge severity-none">Healthy</span>'}
    <div class="result-details">
      <h4>Symptoms</h4><p>${d.symptoms}</p>
      <h4>Treatment</h4><ul>${d.treatment.map(t => `<li>${t}</li>`).join('')}</ul>
      <h4>Prevention</h4><p>${d.prevention}</p>
    </div>
  `;
  backdrop.classList.add('active');
}

function closeDiseaseModal() {
  document.getElementById('diseaseModal').classList.remove('active');
}

// --- Toast ---
function showToast(message, type = 'success') {
  const container = document.querySelector('.toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 400); }, 3500);
}
