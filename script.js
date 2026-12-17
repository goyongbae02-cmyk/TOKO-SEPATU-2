
let keranjang = [];
let total = 0;

function tambah(nama, harga) {
    keranjang.push({
        nama: nama,
        harga: harga
    });

    total += harga;

    tampilkanKeranjang();

    alert(nama + " berhasil ditambahkan!");
}

function tampilkanKeranjang() {
    let daftar = document.getElementById("daftar");

    daftar.innerHTML = "";

    keranjang.forEach((item, index) => {
        daftar.innerHTML += `
            <li>
                ${item.nama} -
                Rp${item.harga.toLocaleString("id-ID")}
                <button onclick="hapus(${index})">
                    Hapus
                </button>
            </li>
        `;
    });

    document.getElementById("total").innerText =
        "Rp" + total.toLocaleString("id-ID");
}

function hapus(index) {
    total -= keranjang[index].harga;

    keranjang.splice(index, 1);

    tampilkanKeranjang();
}

function login() {
    alert("Fitur Login Gmail perlu dikonfigurasi menggunakan Firebase.");
}
