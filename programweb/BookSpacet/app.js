// ======================================
// 1. ARRAY DAN OBJECT
// DATA BUKU
// ======================================

const buku = [
  {
    id: 1,
    nama: "Belajar HTML dan CSS",
    kategori: "Teknologi",
    harga: 85000,
    gambar: "2.jpeg",
  },

  {
    id: 2,
    nama: "JavaScript untuk Pemula",
    kategori: "Teknologi",
    harga: 95000,
    gambar: "3.jpeg",
  },

  {
    id: 3,
    nama: "Menjadi Pendidik Kreatif",
    kategori: "Pendidikan",
    harga: 70000,
    gambar: "4.jpeg",
  },

  {
    id: 4,
    nama: "Bisnis Digital",
    kategori: "Bisnis",
    harga: 110000,
    gambar: "5.jpeg",
  },

  {
    id: 5,
    nama: "Logika Pemrograman",
    kategori: "Teknologi",
    harga: 90000,
    gambar: "6.jpeg",
  },
];

// ======================================
// 2. FUNCTION FORMAT RUPIAH
// ======================================

function rupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(angka);
}

// ======================================
// 3. FUNCTION LOCAL STORAGE
// ======================================

function ambilKeranjang() {
  return JSON.parse(localStorage.getItem("keranjangBuku")) || [];
}

function simpanKeranjang(data) {
  localStorage.setItem("keranjangBuku", JSON.stringify(data));

  updateJumlahKeranjang();
}

// ======================================
// 4. UPDATE JUMLAH KERANJANG
// ======================================

function updateJumlahKeranjang() {
  let jumlah = 0;

  ambilKeranjang().forEach(function (item) {
    jumlah += item.qty;
  });

  $(".jumlahKeranjang").text(jumlah);
}

// ======================================
// 5. FUNCTION MEMBUAT KARTU BUKU
// ======================================

function kartuBuku(item) {
  return `

        <div class="product-card">

            <img src="${item.gambar}" alt="${item.nama}">

            <p class="category">${item.kategori}</p>

            <h3>${item.nama}</h3>

            <p class="price">
                ${rupiah(item.harga)}
            </p>

            <button
                class="btn tambahBuku"
                data-id="${item.id}">

                Tambah ke Keranjang

            </button>

        </div>

    `;
}

// ======================================
// 6. FUNCTION MENAMPILKAN DAFTAR BUKU
// ======================================

function tampilkanBuku(target, data) {
  let html = "";

  data.forEach(function (item) {
    html += kartuBuku(item);
  });

  $(target).html(html);
}

// ======================================
// 7. FUNCTION TAMBAH KE KERANJANG
// ======================================

function tambahBuku(id) {
  let keranjang = ambilKeranjang();

  let bukuDipilih = buku.find(function (item) {
    return item.id === id;
  });

  let sudahAda = keranjang.find(function (item) {
    return item.id === id;
  });

  if (sudahAda) {
    sudahAda.qty++;
  } else {
    keranjang.push({
      ...bukuDipilih,

      qty: 1,
    });
  }

  simpanKeranjang(keranjang);

  alert("Buku berhasil ditambahkan!");
}

// ======================================
// 8. FUNCTION MENAMPILKAN KERANJANG
// ======================================

function tampilkanKeranjang() {
  let keranjang = ambilKeranjang();

  let html = "";

  if (keranjang.length === 0) {
    $("#isiKeranjang").html('<p class="empty">Keranjang masih kosong.</p>');

    hitungPembayaran();

    return;
  }

  keranjang.forEach(function (item) {
    html += `

            <div class="cart-item" data-id="${item.id}">

                <div>

                    <strong>${item.nama}</strong>

                    <br>

                    ${rupiah(item.harga)}

                </div>

                <input
                    type="number"
                    class="jumlahBuku"
                    min="1"
                    value="${item.qty}">

                <button class="remove hapusBuku">
                    Hapus
                </button>

            </div>

        `;
  });

  $("#isiKeranjang").html(html);

  hitungPembayaran();
}

// ======================================
// 9. FUNCTION MENGHITUNG PEMBAYARAN
// ======================================

function hitungPembayaran() {
  let keranjang = ambilKeranjang();

  let total = 0;

  // PERULANGAN
  keranjang.forEach(function (item) {
    let subtotal = item.harga * item.qty;

    total += subtotal;
  });

  // IF ELSE: MENENTUKAN DISKON

  let diskon = 0;

  if (total >= 250000) {
    diskon = total * 0.1;
  } else {
    diskon = 0;
  }

  let totalBayar = total - diskon;

  // MENAMPILKAN HASIL KE HTML

  $("#totalTransaksi").text(rupiah(total));

  $("#nilaiDiskon").text(rupiah(diskon));

  $("#totalBayar").text(rupiah(totalBayar));
}

// ======================================
// 10. JQUERY DOCUMENT READY
// ======================================

$(document).ready(function () {
  updateJumlahKeranjang();

  // MENAMPILKAN BUKU UNGGULAN

  if ($("#bukuUnggulan").length) {
    tampilkanBuku("#bukuUnggulan", buku.slice(0, 3));
  }

  // MENAMPILKAN SEMUA BUKU

  if ($("#daftarBuku").length) {
    tampilkanBuku("#daftarBuku", buku);
  }

  // MENAMPILKAN KERANJANG

  if ($("#isiKeranjang").length) {
    tampilkanKeranjang();
  }

  // ==================================
  // 11. EVENT JQUERY TAMBAH BUKU
  // ==================================

  $(document).on("click", ".tambahBuku", function () {
    let id = Number($(this).data("id"));

    tambahBuku(id);
  });

  // ==================================
  // 12. PENCARIAN DAN FILTER BUKU
  // ==================================

  $("#cariBuku, #filterKategori").on("input change", function () {
    let kata = $("#cariBuku").val().toLowerCase();

    let kategori = $("#filterKategori").val();

    let hasil = buku.filter(function (item) {
      let cocokNama = item.nama.toLowerCase().includes(kata);

      let cocokKategori = item.kategori.toLowerCase().includes(kata);

      let cocokFilter = kategori === "Semua" || item.kategori === kategori;

      return (cocokNama || cocokKategori) && cocokFilter;
    });

    tampilkanBuku("#daftarBuku", hasil);
  });

  // ==================================
  // 13. MENGUBAH JUMLAH PEMBELIAN
  // ==================================

  $(document).on("change", ".jumlahBuku", function () {
    let id = Number($(this).closest(".cart-item").data("id"));

    let jumlah = Number($(this).val());

    // VALIDASI IF ELSE

    if (jumlah <= 0 || !Number.isInteger(jumlah)) {
      alert("Jumlah pembelian harus lebih dari 0!");

      tampilkanKeranjang();

      return;
    }

    let keranjang = ambilKeranjang();

    keranjang = keranjang.map(function (item) {
      if (item.id === id) {
        item.qty = jumlah;
      }

      return item;
    });

    simpanKeranjang(keranjang);

    tampilkanKeranjang();
  });

  // ==================================
  // 14. MENGHAPUS BUKU
  // ==================================

  $(document).on("click", ".hapusBuku", function () {
    let id = Number($(this).closest(".cart-item").data("id"));

    let keranjang = ambilKeranjang().filter(function (item) {
      return item.id !== id;
    });

    simpanKeranjang(keranjang);

    tampilkanKeranjang();
  });

  // ==================================
  // 15. KOSONGKAN KERANJANG
  // ==================================

  $("#kosongkanKeranjang").click(function () {
    simpanKeranjang([]);

    tampilkanKeranjang();

    $("#pesanPembelian").text("Keranjang berhasil dikosongkan.").css("color", "green");
  });

  // ==================================
  // 16. PROSES PESANAN
  // ==================================

  $("#prosesPesanan").click(function () {
    let nama = $("#namaPembeli").val().trim();

    let keranjang = ambilKeranjang();

    if (nama === "") {
      $("#pesanPembelian").text("Nama pembeli wajib diisi!").css("color", "red");
    } else if (keranjang.length === 0) {
      $("#pesanPembelian").text("Keranjang masih kosong!").css("color", "red");
    } else {
      hitungPembayaran();

      $("#pesanPembelian")
        .text("Terima kasih " + nama + ", pesanan berhasil diproses!")
        .css("color", "green");
    }
  });
});