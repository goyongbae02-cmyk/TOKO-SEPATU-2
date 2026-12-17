
/* =================================
   KONFIGURASI SUPABASE
================================= */

const SUPABASE_URL = "MASUKKAN_PROJECT_URL";
const SUPABASE_KEY = "MASUKKAN_PUBLISHABLE_KEY";

const { createClient } = supabase;

const db = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

/* =================================
   LOGIN GOOGLE
================================= */

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

loginBtn.addEventListener("click", loginGoogle);

logoutBtn.addEventListener("click", logoutGoogle);

async function loginGoogle() {
    const { error } = await db.auth.signInWithOAuth({
        provider: "google",
        options: {
            redirectTo: window.location.origin + window.location.pathname
        }
    });

    if (error) {
        alert("Login gagal: " + error.message);
    }
}

/* =================================
   LOGOUT
================================= */

async function logoutGoogle() {
    const { error } = await db.auth.signOut();

    if (error) {
        alert(error.message);
    }
}

/* =================================
   STATUS LOGIN
================================= */

async function cekLogin() {
    const { data: { session } } = await db.auth.getSession();

    tampilkanUser(session?.user || null);
}

function tampilkanUser(user) {
    const loginBtn = document.getElementById("loginBtn");
    const userBox = document.getElementById("userBox");

    if (user) {
        loginBtn.classList.add("hidden");
        userBox.classList.remove("hidden");

        document.getElementById("userName").textContent =
            user.user_metadata.full_name ||
            user.email;

        document.getElementById("userPhoto").src =
            user.user_metadata.avatar_url ||
            "https://placehold.co/80x80";
    } else {
        loginBtn.classList.remove("hidden");
        userBox.classList.add("hidden");
    }
}

db.auth.onAuthStateChange((event, session) => {
    tampilkanUser(session?.user || null);
});

cekLogin();

/* =================================
   DATA PRODUK
================================= */

const produk = [
    {
        id: 1,
        nama: "Nike Air Red",
        kategori: "Sneakers",
        harga: 750000,
        gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 2,
        nama: "Adidas Street",
        kategori: "Casual",
        harga: 650000,
        gambar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600"
    },
    {
        id: 3,
        nama: "Running Sport",
        kategori: "Running",
        harga: 550000,
        gambar: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=600"
    },
    {
        id: 4,
        nama: "Classic White",
        kategori: "Casual",
        harga: 450000,
        gambar: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600"
    },
    {
        id: 5,
        nama: "Street Sneaker",
        kategori: "Sneakers",
        harga: 620000,
        gambar: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600"
    },
    {
        id: 6,
        nama: "Sport Flex",
        kategori: "Running",
        harga: 790000,
        gambar: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=600"
    },
    {
        id: 7,
        nama: "Daily Canvas",
        kategori: "Casual",
        harga: 390000,
        gambar: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=600"
    },
    {
        id: 8,
        nama: "Retro Runner",
        kategori: "Sneakers",
        harga: 710000,
        gambar: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=600"
    }
];

let keranjang = [];
let kategoriAktif = "Semua";

/* =================================
   FORMAT RUPIAH
================================= */

function rupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

/* =================================
   TAMPILKAN PRODUK
================================= */

function tampilkanProduk() {
    const cari = document
        .getElementById("search")
        .value.toLowerCase();

    const hasil = produk.filter(p => {
        return (
            (kategoriAktif === "Semua" ||
            p.kategori === kategoriAktif) &&
            p.nama.toLowerCase().includes(cari)
        );
    });

    document.getElementById("daftarProduk").innerHTML =
        hasil.length
        ? hasil.map(p => `
            <div class="card">
                <img
                    src="${p.gambar}"
                    alt="${p.nama}"
                    onerror="this.src='https://placehold.co/600x400?text=STEPUP+SHOES'"
                >

                <div class="info">
                    <small>${p.kategori}</small>
                    <h3>${p.nama}</h3>
                    <div class="price">${rupiah(p.harga)}</div>

                    <button onclick="tambah(${p.id})">
                        + Tambah Keranjang
                    </button>
                </div>
            </div>
        `).join("")
        : "<p>Produk tidak ditemukan.</p>";
}

/* =================================
   FILTER KATEGORI
================================= */

document.querySelector(".categories")
.addEventListener("click", function(e) {
    const button = e.target.closest("[data-category]");

    if (!button) return;

    kategoriAktif = button.dataset.category;

    document.querySelectorAll(".categories button")
    .forEach(b => b.classList.remove("active"));

    button.classList.add("active");

    tampilkanProduk();
});

/* =================================
   PENCARIAN
================================= */

document.getElementById("search")
.addEventListener("input", tampilkanProduk);

/* =================================
   KERANJANG
================================= */

function tambah(id) {
    const p = produk.find(x => x.id === id);

    keranjang.push(p);

    tampilkanKeranjang();

    alert(p.nama + " berhasil ditambahkan!");
}

function hapus(index) {
    keranjang.splice(index, 1);

    tampilkanKeranjang();
}

function tampilkanKeranjang() {
    const daftar = document.getElementById("daftarKeranjang");

    if (keranjang.length === 0) {
        daftar.innerHTML = "<li>Keranjang masih kosong.</li>";
    } else {
        daftar.innerHTML = keranjang.map((p, i) => `
            <li>
                ${p.nama} - ${rupiah(p.harga)}

                <button class="remove"
                onclick="hapus(${i})">
                    Hapus
                </button>
            </li>
        `).join("");
    }

    const total = keranjang.reduce(
        (sum, p) => sum + p.harga, 0
    );

    document.getElementById("total").innerText =
        rupiah(total);
}

/* =================================
   JALANKAN WEBSITE
================================= */

tampilkanProduk();
tampilkanKeranjang();
