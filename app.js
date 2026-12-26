// Homepage background slideshow: প্রতি ৪.৫ সেকেন্ডে ছবি বদলাবে
const slides = [...document.querySelectorAll('.slide')];
const dotsWrap = document.querySelector('.dots');
let current = 0;
let timer;

slides.forEach((slide, index) => {
  const dot = document.createElement('button');
  dot.className = 'dot' + (index === 0 ? ' active' : '');
  dot.type = 'button';
  dot.setAttribute('aria-label', `ছবি ${index + 1}`);
  dot.addEventListener('click', () => showSlide(index));
  dotsWrap.appendChild(dot);
});

const dots = [...dotsWrap.querySelectorAll('.dot')];

function showSlide(index) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = index;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
  restartTimer();
}

function nextSlide() {
  showSlide((current + 1) % slides.length);
}

function restartTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    const next = (current + 1) % slides.length;
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = next;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }, 4500);
}

restartTimer();
document.getElementById('year').textContent = new Date().getFullYear();
