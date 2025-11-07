document.getElementById("registrationForm").addEventListener("submit", function(event) {
      event.preventDefault(); /*untuk mencegah loading halaman*/
      alert("Anda telah terdaftar!");
      this.reset(); /*untuk menghapus isi form*/
    });