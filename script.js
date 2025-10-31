// ANIMASI FADE + SLIDE SAAT SCROLL
window.addEventListener('scroll', reveal);

function reveal() {
  let reveals = document.querySelectorAll('.reveal');

  for (let i = 0; i < reveals.length; i++) {
    let windowHeight = window.innerHeight;
    let revealTop = reveals[i].getBoundingClientRect().top;
    let revealPoint = 150;

    if (revealTop < windowHeight - revealPoint) {
      reveals[i].classList.add('show');
    } else {
      reveals[i].classList.remove('show');
    }
  }
}
// === ANIMASI MEMBESAR SAAT DIKLIK ===
document.addEventListener('DOMContentLoaded', () => {
  // Pilih elemen yang mau diberi efek klik
  const clickable = document.querySelectorAll('.card, .btn, .nav-links a');

  clickable.forEach(el => {
    el.classList.add('click-animate'); // tambahkan class untuk transisi
    el.addEventListener('click', () => {
      el.classList.add('clicked');
      setTimeout(() => {
        el.classList.remove('clicked');
      }, 200); // 0.2 detik balik normal
    });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  function typeEffect(element, text, speed = 70, callback) {
    let i = 0;
    element.textContent = "";
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
        if (callback) callback();
      }
    }, speed);
  }

  const title = document.getElementById("typing-title");
  const desc = document.getElementById("typing-desc");

  const titleText = title.textContent;
  const descText = desc.textContent;

  title.textContent = "";
  desc.textContent = "";

  // Ketik judul dulu, baru deskripsi
  typeEffect(title, titleText, 80, () => {
    typeEffect(desc, descText, 40);
  });
});
const elements = document.querySelectorAll('.animate-on-scroll:not(.no-scroll-anim)');
window.addEventListener('scroll', () => {
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});
