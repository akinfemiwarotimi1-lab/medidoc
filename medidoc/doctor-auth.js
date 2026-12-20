// Get doctors from storage, or empty if none
function getRegisteredDoctors() {
  return JSON.parse(localStorage.getItem('medidoc_registered') || '[]');
}
function saveRegisteredDoctors(list) {
  localStorage.setItem('medidoc_registered', JSON.stringify(list));
}

// MDCN License check: Must look like MDCN/12345/2018
function isValidLicense(license) {
  const pattern = /^MDCN\/\d{4,6}\/\d{4}$/i;
  return pattern.test(license.trim());
}

// SIGNUP - WITH FILE UPLOAD
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;
    const license = document.getElementById('license').value.trim();
    const specialty = document.getElementById('specialty').value;
    const price = document.getElementById('price').value;
    const msg = document.getElementById('msg');

    const certFile = document.getElementById('certFile')?.files[0];
    const idFile = document.getElementById('idFile')?.files[0];
    const photoFile = document.getElementById('photoFile')?.files[0];

    if (!isValidLicense(license)) { msg.textContent="❌ Invalid license. Use MDCN/12345/2018"; msg.style.color="red"; return; }
    if (password.length < 8) { msg.textContent="❌ Password must be 8+"; msg.style.color="red"; return; }
    if (!certFile || !idFile || !photoFile) { msg.textContent="❌ Upload Certificate + ID + Photo. All 3 required."; msg.style.color="red"; return; }

    const all = getRegisteredDoctors();
    if (all.find(d => d.email === email)) { msg.textContent="❌ Email already used."; msg.style.color="red"; return; }

    // Convert files to text we fit save
    const toBase64 = (file) => new Promise((res) => {
      const r = new FileReader(); r.onload = () => res(r.result); r.readAsDataURL(file);
    });

    msg.textContent = "⏳ Uploading documents..."; msg.style.color="orange";
    const certData = await toBase64(certFile);
    const idData = await toBase64(idFile);
    const photoData = await toBase64(photoFile);

    const newDoctor = {
      id: Date.now(), name, email, password: btoa(password),
      license, specialty, price: Number(price),
      status: "pending", rating: 5.0, available: false,
      img: photoData,
      certificate: certData, govId: idData,
      certificateName: certFile.name,
      submittedAt: new Date().toLocaleString()
    };
    all.push(newDoctor); saveRegisteredDoctors(all);
    msg.textContent="✅ Submitted! Admin go review your certificate.";
    msg.style.color="green"; signupForm.reset();
  });
}

    // For manual MVP: password hashed with simple hash (NOT for real production)
    // In real app we go use backend + bcrypt
    const newDoctor = {
      id: Date.now(), name, email,
      password: btoa(password), // demo only
      license, specialty, price: Number(price),
      status: "pending", // pending -> approved -> you approve am
      rating: 5.0, available: false,
      img: `https://i.pravatar.cc/200?u=${email}`
    };
    all.push(newDoctor);
    saveRegisteredDoctors(all);

    msg.textContent = "✅ Account created! Status: PENDING verification. Admin go verify your MDCN license soon.";
    msg.style.color = "green";
    signupForm.reset();
  });
}

// LOGIN
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const msg = document.getElementById('loginMsg');
    const all = getRegisteredDoctors();
    const doc = all.find(d => d.email === email && d.password === btoa(password));

    if (!doc) { msg.textContent="❌ Wrong email or password"; msg.style.color="red"; return; }
    if (doc.status === "pending") { msg.textContent="⏳ Your account dey pending. Admin never approve your license yet."; msg.style.color="orange"; return; }
    if (doc.status === "rejected") { msg.textContent="❌ Your license was rejected. Contact support."; msg.style.color="red"; return; }

    localStorage.setItem('medidoc_current_doctor', JSON.stringify(doc));
    window.location.href = 'doctor-dashboard.html';
  });
}