// Indikator bahwa file JS berhasil dimuat
console.log("Javascript Poliban Digicraft Studio siap digunakan.")

/* A.Logika Untuk Halaman Produk (produk.html) */
//  1. Fungsi Konfirmasi Pemesanan Paket Layanan
function pesanPaket(namaPaket, harga) {
    let konfirmasi = confirm (
        "Anda memilih paket: " + namaPaket + " (" + harga + ") \n" +
        "Apakah Anda ingin melanjutkan ke halaman formulir kontak?"
    );
    if (konfirmasi) {
        // Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

//  2. Fungsi Simulasi Hitung Estimasi Biaya
function hitungEstimasi() {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // Validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("Peringatan: Silahkan pilih salah satu paket layanan terlebih dahulu");
        return;
    }
    let hargaDasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // Tampilkan hasil ke DOM dengan format rupiah
    hasilText.innerText = "Rp " + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080"; // Aksen warna teal poliban

}

/* B. Logika Untuk Halaman Kontak (kontak.html) - Dynamic Form Input */
let jumlahLink = 1;
// Hitungan indeks untuk penomoran field dinamis
function tambahInputLink() {
    jumlahLink++;

    // 1. Ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. Buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // 3. Masukkan template HTML untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
    <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahLink}.com" class="input-dynamic">
    <button type="button" class="btn-hapus" onclick="hapusInputLink('${divBaru.id}')">Hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);
    
    console.log("Input link referensi ke-" + jumlahLink + " berhasil ditambahkan. "); 
}

// Fungsi menghapus Baris Inputan Tertentu
function hapusInputLink(rowid) {
    let barisTarget = document.getElementById(rowid);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Elemen " + rowid + " berhasil dihapus ");
    }
}