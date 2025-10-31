const loginForm = document.getElementById("loginForm");
const absensiSection = document.getElementById("absensiSection");
const logoutBtn = document.getElementById("logoutBtn");

const validUser = {
    username: "radjarizky",
    password: "1109"
};

loginForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    if (user === "" || pass === "") {
        alert("Semua field harus diisi!");
        return;
    }

    if (user === validUser.username && pass === validUser.password) {
        alert("Login berhasil! Selamat datang, " + user + ".");
        loginForm.parentElement.classList.add("hidden");
        absensiSection.classList.remove("hidden");
        logoutBtn.classList.remove("hidden");
    } else {
        alert("Username atau password salah!");
    }
});

const absensiForm = document.getElementById("absensiForm");
absensiForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const status = document.getElementById("status").value;

    if (nama === "" || status === "") {
        alert("Mohon isi nama dan status kehadiran!");
        return;
    }

    alert(`Terima kasih, ${nama}! Absensi dengan status "${status}" telah tercatat.`);
    absensiForm.reset();
});

logoutBtn.addEventListener("click", function() {
    const confirmLogout = confirm("Apakah Anda yakin ingin logout?");
    if (confirmLogout) {
        absensiSection.classList.add("hidden");
        loginForm.parentElement.classList.remove("hidden");
        logoutBtn.classList.add("hidden");
        loginForm.reset();
        absensiForm.reset();
        alert("Anda telah logout.");
    }
});
