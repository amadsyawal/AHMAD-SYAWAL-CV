// Menu di HP
const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
};

// Perbesar foto
const zoom = document.querySelector("#zoom"),
  big = zoom.querySelector("img");
zoom.onclick = (e) => {
  if (e.target !== big) zoom.close();
};
function buka(src) {
  big.src = src;
  zoom.showModal();
}

// Pasang foto. Jika file belum ada, kotak "+" tetap tampil.
function pasang(kotak) {
  const img = new Image();
  img.alt = kotak.textContent.replace("+", "").trim() || "Foto portofolio";
  img.tabIndex = 0;
  img.onload = () => kotak.replaceChildren(img);
  img.onclick = () => buka(img.src);
  img.onkeydown = (e) => {
    if (e.key === "Enter") buka(img.src);
  };
  img.src = kotak.dataset.foto;
}

// Galeri otomatis: tambah foto dengan menaikkan data-total di index.html
document.querySelectorAll("[data-gallery]").forEach((galeri) => {
  for (let i = 1; i <= galeri.dataset.total; i++) {
    const f = document.createElement("figure");
    f.className = "foto";
    f.dataset.foto = `foto/${galeri.dataset.gallery}-${i}.jpg`;
    galeri.append(f);
  }
});
document.querySelectorAll("[data-foto]").forEach(pasang);

// Tandai menu sesuai bagian yang sedang dilihat
const pengamat = new IntersectionObserver(
  (daftar) =>
    daftar.forEach((d) => {
      const link = nav.querySelector(`a[href="#${d.target.id}"]`);
      if (d.isIntersecting && link) {
        nav.querySelectorAll("a").forEach((a) => a.classList.toggle("on", a === link));
      }
    }),
  { rootMargin: "-40% 0px -55% 0px" },
);
document.querySelectorAll("section[id]").forEach((s) => pengamat.observe(s));