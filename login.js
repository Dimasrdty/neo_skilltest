// Form regist -> login
function toggleAuthForm(mode) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (mode === 'register') {
        loginForm.classList.remove('active');
        registerForm.classList.add('active');
    } else {
        registerForm.classList.remove('active');
        loginForm.classList.add('active');
    }
}

// Submit form login
function handleLogin(event) {
    event.preventDefault(); // Mencegah reload halaman bawaan browser
    
    const email = document.getElementById('login-email').value;
    const sandi = document.getElementById('login-password').value;

    // cek ke db
    console.log("Mencoba login dengan:", email);
    
    // Kalo berhasil -> dashboard
    alert("Login Berhasil! Selamat Datang.");
    window.location.href = 'index.html'; 
}

// Submit form regist
function handleRegister(event) {
    event.preventDefault();

    const nama = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const sandi = document.getElementById('reg-password').value;
    const konfirmasiSandi = document.getElementById('reg-confirm').value;

    // Validasi kecocokan password
    if (sandi !== konfirmasiSandi) {
        alert("Konfirmasi gagal! Kata sandi yang dimasukkan tidak sama.");
        return;
    }

    if (sandi.length < 8) {
        alert("Kata sandi minimal harus terdiri dari 8 karakter.");
        return;
    }

    console.log("Registrasi Berhasil untuk:", { nama, email });
    
    alert(`Akun berhasil dibuat!\nSilakan masuk menggunakan email Anda.`);
    
    // Kosong after regist
    event.target.reset();
    
    // Back ke login
    toggleAuthForm('login');
}