function getPatients(){ return JSON.parse(localStorage.getItem('medidoc_patients') || '[]'); }
function savePatients(l){ localStorage.setItem('medidoc_patients', JSON.stringify(l)); }

// PATIENT SIGNUP
const sForm = document.getElementById('patientSignupForm');
if (sForm) {
  sForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('pName').value.trim();
    const email = document.getElementById('pEmail').value.trim().toLowerCase();
    const phone = document.getElementById('pPhone').value.trim();
    const password = document.getElementById('pPassword').value;
    const dob = document.getElementById('pDob').value;
    const gender = document.getElementById('pGender').value;
    const msg = document.getElementById('pMsg');
    const all = getPatients();

    if (all.find(p => p.email === email)) { msg.textContent="❌ Email already used. Login instead."; msg.style.color="red"; return; }
    if (password.length < 8) { msg.textContent="❌ Password must be 8+"; msg.style.color="red"; return; }

    const newPatient = { id: Date.now(), name, email, phone, password: btoa(password), dob, gender, bookings: [] };
    all.push(newPatient); savePatients(all);
    localStorage.setItem('medidoc_current_patient', JSON.stringify(newPatient));
    msg.textContent="✅ Account created! Redirecting..."; msg.style.color="green";
    setTimeout(()=> window.location.href='doctors.html', 800);
  });
}

// PATIENT LOGIN
const lForm = document.getElementById('patientLoginForm');
if (lForm) {
  lForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('plEmail').value.trim().toLowerCase();
    const password = document.getElementById('plPassword').value;
    const msg = document.getElementById('plMsg');
    const user = getPatients().find(p => p.email===email && p.password===btoa(password));
    if(!user){ msg.textContent="❌ Wrong email or password"; msg.style.color="red"; return; }
    localStorage.setItem('medidoc_current_patient', JSON.stringify(user));
    window.location.href='doctors.html';
  });
}