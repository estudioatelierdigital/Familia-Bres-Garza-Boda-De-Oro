/* =========================
   CONFIGURACIÓN PRINCIPAL
   Cambia aquí fotos, música o textos si el cliente pide ajustes.
========================= */
const CONFIG = {
  noKids: true,
  eventDate: "2026-09-19T19:00:00",
  familyName: "Familia Bres Garza",
  coupleFullName: "María del Carmen Garza García & Augusto Francisco Bres Pintos",
  introDateText: "19 de Septiembre de 2026",
  heroText: "50 años de amor, fe y bendiciones compartidas.",
  whatsappPhone: "528341502991",
  whatsappMessage: "Hola, confirmo mi asistencia a las bodas de oro de la Familia Bres Garza.",
  musicFile: "assets/audio/musica.mp3",
  heroImage: "assets/img/portada-iglesia.jpg",
  gallery: [
    "assets/img/galeria-1.jpg",
    "assets/img/galeria-2.jpg",
    "assets/img/galeria-3.jpg",
    "assets/img/galeria-4.jpg",
    "assets/img/galeria-5.jpg",
    "assets/img/galeria-6.jpg",
    "assets/img/galeria-7.jpg",
    "assets/img/galeria-8.jpg",
    "assets/img/galeria-9.jpg",
    "assets/img/galeria-10.jpg",
    "assets/img/galeria-11.jpg",
    "assets/img/galeria-12.jpg",
    "assets/img/galeria-13.jpg",
    "assets/img/galeria-14.jpg",
    "assets/img/galeria-15.jpg"
  ]
};

/* =========================
   ELEMENTOS BASE
========================= */
const intro = document.getElementById("intro");
const openInvitation = document.getElementById("openInvitation");
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const heroImage = document.getElementById("heroImage");
const whatsappButton = document.getElementById("whatsappButton");
const adultOnlyCard = document.getElementById("adultOnlyCard");

let musicIsPlaying = false;

/* =========================
   CARGA DE CONTENIDO
========================= */
document.getElementById("introFamilyName").textContent = CONFIG.familyName;
document.getElementById("familyName").textContent = CONFIG.familyName;
document.getElementById("coupleFullName").textContent = CONFIG.coupleFullName;
document.getElementById("introDate").textContent = CONFIG.introDateText;
document.getElementById("heroText").textContent = CONFIG.heroText;

heroImage.src = CONFIG.heroImage;
heroImage.onerror = () => {
  heroImage.style.display = "none";
};

music.querySelector("source").src = CONFIG.musicFile;
music.load();

if (adultOnlyCard && CONFIG.noKids) {
  adultOnlyCard.hidden = false;
}

whatsappButton.href = `https://wa.me/${CONFIG.whatsappPhone}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

/* =========================
   INTRO + MÚSICA
========================= */
openInvitation.addEventListener("click", async () => {
  intro.classList.add("hidden");

  try {
    await music.play();
    musicIsPlaying = true;
    updateMusicIcon();
  } catch (error) {
    musicIsPlaying = false;
    updateMusicIcon();
  }
});

musicButton.addEventListener("click", async () => {
  if (musicIsPlaying) {
    music.pause();
    musicIsPlaying = false;
    updateMusicIcon();
    return;
  }

  try {
    await music.play();
    musicIsPlaying = true;
  } catch (error) {
    musicIsPlaying = false;
  }

  updateMusicIcon();
});

function updateMusicIcon() {
  musicButton.innerHTML = musicIsPlaying
    ? `<i class="fa-solid fa-volume-high"></i>`
    : `<i class="fa-solid fa-volume-xmark"></i>`;
}

/* =========================
   COUNTDOWN
========================= */
function updateCountdown() {
  const target = new Date(CONFIG.eventDate).getTime();
  const now = Date.now();
  const distance = target - now;

  if (distance <= 0) {
    setCountdownValue("days", 0);
    setCountdownValue("hours", 0);
    setCountdownValue("minutes", 0);
    setCountdownValue("seconds", 0);
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  setCountdownValue("days", days);
  setCountdownValue("hours", hours);
  setCountdownValue("minutes", minutes);
  setCountdownValue("seconds", seconds);
}

function setCountdownValue(id, value) {
  document.getElementById(id).textContent = String(value).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =========================
   GALERÍA
========================= */
const galleryContainer = document.getElementById("galleryContainer");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

CONFIG.gallery.forEach((image, index) => {
  const img = document.createElement("img");
  img.src = image;
  img.alt = `Recuerdo ${index + 1} de la Familia Bres Garza`;
  img.loading = "lazy";

  img.onerror = () => {
    img.style.display = "none";
  };

  img.addEventListener("click", () => openLightbox(image));
  galleryContainer.appendChild(img);
});

function openLightbox(src) {
  lightboxImage.src = src;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeGalleryLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

closeLightbox.addEventListener("click", closeGalleryLightbox);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeGalleryLightbox();
  }
});

window.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox.classList.contains("active")) {
    closeGalleryLightbox();
  }
});

/* =========================
   REVEAL AL SCROLL
========================= */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.05
  }
);

revealElements.forEach(element => revealObserver.observe(element));