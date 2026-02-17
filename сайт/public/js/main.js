// Анимации появления секций
window.addEventListener('scroll', () => {
  document.querySelectorAll('section').forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) sec.classList.add('visible');
  });
});

// Авторизация
document.addEventListener("DOMContentLoaded", () => {
  const regForm = document.getElementById("registerForm");
  const logForm = document.getElementById("loginForm");
  const logoutBtn = document.getElementById("logoutBtn");

  if (regForm) regForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      name: name.value,
      email: email.value,
      password: password.value
    };
    const res = await fetch("../api/register.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const msg = await res.text();
    alert(msg);
    if (msg.includes("успешно")) location.href = "login.html";
  });

  if (logForm) logForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = {
      email: loginEmail.value,
      password: loginPassword.value
    };
    const res = await fetch("../api/login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const msg = await res.text();
    alert(msg);
    if (msg.includes("успешно")) location.href = "dashboard.html";
  });

  if (logoutBtn)
    logoutBtn.addEventListener("click", async () => {
      await fetch("../api/logout.php");
      location.href = "login.html";
    });
});

document.addEventListener('DOMContentLoaded', function() {
  const slider = document.querySelector('.before-after-slider');
  if(!slider) return;

  const beforeImage = slider.querySelector('.before-image');
  const afterImage = slider.querySelector('.after-image');
  const handle = slider.querySelector('.slider-handle');

  let isDragging = false;

  const startDrag = (e) => {
    isDragging = true;
    e.preventDefault();
  };

  const stopDrag = () => {
    isDragging = false;
  };

  const doDrag = (e) => {
    if (!isDragging) return;
    const sliderRect = slider.getBoundingClientRect();
    const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
    let pos = clientX - sliderRect.left;
    if(pos < 0) pos = 0;
    if(pos > sliderRect.width) pos = sliderRect.width;
    const percent = pos / sliderRect.width * 100;
    beforeImage.style.width = percent + '%';
    handle.style.left = percent + '%';
  };

  handle.addEventListener('mousedown', startDrag);
  handle.addEventListener('touchstart', startDrag);
  window.addEventListener('mouseup', stopDrag);
  window.addEventListener('touchend', stopDrag);
  window.addEventListener('mousemove', doDrag);
  window.addEventListener('touchmove', doDrag);

  // Инициализация позиции ползунка по центру
  beforeImage.style.width = '50%';
  handle.style.left = '50%';
});
