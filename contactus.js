document.getElementById("contactusForm").addEventListener("submit", function(event) {
      event.preventDefault(); /*untuk mencegah loading halaman*/
      alert("Pesan Anda telah terkirim!");
      this.reset(); /*untuk menghapus isi form*/
    });