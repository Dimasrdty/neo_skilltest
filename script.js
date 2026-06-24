let dataKeuangan = {
    saldo: 0,
    pemasukkan: 0,
    pengeluaran: 0,
    transaksi: [],
    goalTabungan: null
};

// Switch Tab
function switchPage(pageId, buttonElement) {
    // Sembunyikan semua konten halaman dan matikan status aktif tombol nav
    document.querySelectorAll('.page-content').forEach(page => page.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    
    // Aktifkan halaman dan tombol pilihan
    document.getElementById(pageId).classList.add('active');
    buttonElement.classList.add('active');

    // Change text sesuai page
    const logoText = document.getElementById('logo-text');
    if(pageId === 'dashboard') logoText.innerText = "My Financial Report";
    if(pageId === 'cashflow ') logoText.innerText = "My Cashflow";
}

// format rupiah
function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString('id-ID');
}

// add transaksi baru
function tambahTransaksi() {
    const deskripsi = document.getElementById('cf-deskripsi').value;
    const jumlah = parseFloat(document.getElementById('cf-jumlah').value);
    const jenis = document.getElementById('cf-jenis').value;
    
    // Validasi input
    if (!deskripsi || isNaN(jumlah) || jumlah <= 0) {
        alert("Mohon isi deskripsi dan jumlah uang dengan benar!");
        return;
    }

    const tanggalHariIni = new Date().toLocaleDateString('id-ID');
    
    // Menyimpan data objek baru 
    dataKeuangan.transaksi.push({
        tanggal: tanggalHariIni,
        deskripsi: deskripsi,
        jumlah: jumlah,
        jenis: jenis
    });

    // Menghitung perubahan saldo, pemasukan, dan pengeluaran
    if (jenis === "Pemasukkan") {
        dataKeuangan.pemasukkan += jumlah;
        dataKeuangan.saldo += jumlah;
    } else {
        dataKeuangan.pengeluaran += jumlah;
        dataKeuangan.saldo -= jumlah;
    }

    // Mengosongkan form input 
    document.getElementById('cf-deskripsi').value = '';
    document.getElementById('cf-jumlah').value = '';

    // Perbarui UI Tampilan
    updateUI();
}

// Sinkron data ke tampilan
function updateUI() {
    // Mengubah angka panel card di dashboard
    document.getElementById('dash-saldo').innerText = formatRupiah(dataKeuangan.saldo);
    document.getElementById('dash-masuk').innerText = formatRupiah(dataKeuangan.pemasukkan);
    document.getElementById('dash-keluar').innerText = formatRupiah(dataKeuangan.pengeluaran);

    // ubah isi tabel riwayat real-time
    const tabelBody = document.getElementById('table-transaksi');
    if (dataKeuangan.transaksi.length === 0) {
        tabelBody.innerHTML = `<tr><td colspan="3" class="text-center">Tidak ada data untuk ditampilkan.</td></tr>`;
    } else {
        tabelBody.innerHTML = '';
        dataKeuangan.transaksi.forEach(trx => {
            const warnaTeks = trx.jenis === 'Pemasukkan' ? 'color: #10b981;' : 'color: #ef4444;';
            const tanda = trx.jenis === 'Pemasukkan' ? '+' : '-';
            tabelBody.innerHTML += `
                <tr>
                    <td>${trx.tanggal}</td>
                    <td>${trx.deskripsi}</td>
                    <td style="${warnaTeks} font-weight: bold;">${tanda} ${formatRupiah(trx.jumlah)}</td>
                </tr>
            `;
        });
    }
}

updateUI();