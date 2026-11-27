// Tahun otomatis di footer
document.getElementById('year').textContent = new Date().getFullYear();

// Efek Typing
const words = ["tampilan web.", "UI/UX yang rapi.", "sistem informasi.", "video yang menarik."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let typeSpeed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentWord.length) {
    typeSpeed = 2000; // Jeda sebelum menghapus
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeSpeed = 500; // Jeda sebelum mengetik kata baru
  }

  setTimeout(typeEffect, typeSpeed);
}

// Efek Tilt 3D pada Kartu
const cards = document.querySelectorAll('.project');
cards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Hitung kemiringan (max 10 derajat)
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
  });
});

// Mulai efek jika elemen ada
if (typingElement) {
  setTimeout(typeEffect, 1000);
}

// Menu aktif saat scroll
const links = document.querySelectorAll('#navMenu .nav-link');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && spy.observe(s));

// Tutup menu mobile setelah klik
links.forEach(a => a.addEventListener('click', () => {
  const menu = document.getElementById('navMenu');
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

// Tombol "Kembali ke atas" muncul setelah scroll
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  toTop.classList.toggle('show', window.scrollY > 500);
}, { passive: true });

// Kontak berbentuk kalimat: validasi lalu buka aplikasi email
const EMAIL_TUJUAN = 'aldinug1403@gmail.com';
const form = document.getElementById('contactForm');
const hint = document.getElementById('formHint');
form.addEventListener('submit', e => {
  e.preventDefault();
  form.classList.add('was-validated');
  if (!form.checkValidity()) {
    hint.textContent = 'Lengkapi nama dan topiknya dulu ya.';
    return;
  }
  const nama = document.getElementById('nama').value.trim();
  const topik = document.getElementById('topik').value.trim();
  const subject = encodeURIComponent('[Portofolio] ' + topik);
  const body = encodeURIComponent('Halo Aldi,\n\nNama saya ' + nama + ' dan saya tertarik pada ' + topik + '.\n\nSalam,\n' + nama);
  window.location.href = 'mailto:' + EMAIL_TUJUAN + '?subject=' + subject + '&body=' + body;
});
// Animasi Reveal on Scroll
const revealElements = document.querySelectorAll('.section-title, .project, .step, .about-text, .hero-text');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target); // Animasi hanya jalan sekali
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.classList.add('reveal'); // Tambahkan class reveal otomatis via JS
  revealObserver.observe(el);
});