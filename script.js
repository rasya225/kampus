// Saat halaman dimuat, tambahkan kelas animasi
window.addEventListener("DOMContentLoaded", () => {
  const content = document.querySelector(".content");
  if (content) {
    content.classList.add("fade-in");
  }

  // Tambahkan efek klik ke link navigasi
  const links = document.querySelectorAll(".nav-link");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      document.body.classList.add("fade-out");
      setTimeout(() => {
        window.location = link.href;
      }, 300);
    });
  });
});
