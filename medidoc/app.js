// MediDoc - app.js - ONLY REAL APPROVED DOCTORS

// Get all APPROVED real doctors from signup
function getAllDoctors() {
  const registered = JSON.parse(localStorage.getItem('medidoc_registered') || '[]');
  return registered
    .filter(d => d.status === 'approved')
    .map(d => ({
      id: d.id,
      name: d.name,
      specialty: d.specialty,
      rating: d.rating || 5.0,
      price: d.price,
      available: d.available || false,
      exp: "Verified MDCN",
      img: d.img,
      license: d.license,
      email: d.email
    }));
}

let currentFilter = 'All';

function filterDoctors(spec) {
  currentFilter = spec;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');
  renderDoctors();
}

function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  const onlyAvailable = document.getElementById('availableCheck')?.checked;
  let list = getAllDoctors().filter(d => currentFilter === 'All' || d.specialty === currentFilter);
  if (onlyAvailable) list = list.filter(d => d.available);

  if (list.length === 0) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;background:white;padding:40px;border-radius:20px">
        <div style="font-size:50px">👩‍⚕️</div>
        <h3>No doctors found yet</h3>
        <p style="color:#666;margin:8px 0">No approved doctor for this specialty yet.<br>Doctors must sign up, upload MDCN certificate, and admin must approve.</p>
        <a href="doctor-signup.html" class="btn" style="margin-top:10px;display:inline-block">Are you a doctor? Join MediDoc</a>
      </div>`;
    return;
  }

  grid.innerHTML = list.map(d => `
    <div class="doctor-card">
      <img src="${d.img}" alt="${d.name}">
      <span class="${d.available ? 'online-dot' : 'offline-dot'}">${d.available ? '🟢 Available Now' : '⚪ Offline'}</span>
      <h3>${d.name}</h3>
      <p>${d.specialty} • ${d.exp}</p>
      <p>⭐ ${d.rating} • ✅ Verified • ${d.license}</p>
      <p class="price">From ₦${Number(d.price).toLocaleString()}</p>
      <button onclick="bookDoctor(${d.id})" class="btn full">Book Now</button>
    </div>
  `).join('');
}

function bookDoctor(id) {
  // Patient must login first
  const patient = JSON.parse(localStorage.getItem('medidoc_current_patient') || 'null');
  if (!patient) {
    alert("Please create patient account / login first to book.");
    window.location.href = 'patient-login.html';
    return;
  }
  localStorage.setItem('selectedDoctor', id);
  window.location.href = 'booking.html';
}

// Run on page load
renderDoctors();