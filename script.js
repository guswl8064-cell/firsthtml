// 네비게이션 토글
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });
}

// 현재 연도
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 스크롤 시 활성 메뉴
const links = document.querySelectorAll('.nav a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

function updateActiveLink() {
  const pos = window.scrollY + 100;
  sections.forEach((sec, i) => {
    const start = sec.offsetTop;
    const end = start + sec.offsetHeight;
    if (pos >= start && pos < end) {
      links.forEach(l => l.classList.remove('active'));
      links[i].classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveLink);
window.addEventListener('load', updateActiveLink);

// 문의 폼 유효성 검사
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const success = document.getElementById('formSuccess');

    let ok = true;
    if (!name.value.trim()) { nameError.textContent = '이름을 입력하세요.'; ok = false; } else { nameError.textContent=''; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) { emailError.textContent='이메일을 입력하세요.'; ok = false; }
    else if (!emailRegex.test(email.value)) { emailError.textContent='올바른 이메일 형식이 아닙니다.'; ok=false; }
    else { emailError.textContent=''; }
    if (!message.value.trim()) { messageError.textContent='메시지를 입력하세요.'; ok = false; } else { messageError.textContent=''; }

    if (ok) {
      success.hidden = false;
      form.reset();
      setTimeout(() => success.hidden = true, 3000);
    }
  });
}
