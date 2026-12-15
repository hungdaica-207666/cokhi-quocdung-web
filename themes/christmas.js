(function initChristmasTheme() {
  // 1. Tạo khung chứa tuyết rơi
  const container = document.createElement("div");
  container.id = "xmas-snow-container";
  document.body.appendChild(container);

  // 2. Tạo tiểu cảnh Cây thông Noel & Người tuyết bằng SVG
  const decor = document.createElement("div");
  decor.id = "xmas-corner-decor";
  decor.innerHTML = `
    <!-- Người tuyết dễ thương -->
    <svg width="64" height="82" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="96" rx="26" ry="4" fill="#cbd5e1" opacity="0.6"/>
      <circle cx="40" cy="74" r="21" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="40" cy="44" r="15" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M25 46 L10 36 M15 39 L12 32" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M55 46 L70 36 M65 39 L68 32" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M27 56 Q40 62 53 56" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
      <path d="M46 57 L50 72" stroke="#dc2626" stroke-width="5" stroke-linecap="round"/>
      <circle cx="35" cy="41" r="2" fill="#1e293b"/>
      <circle cx="45" cy="41" r="2" fill="#1e293b"/>
      <polygon points="40,44 51,46 40,48" fill="#f97316"/>
      <circle cx="40" cy="68" r="2" fill="#1e293b"/>
      <circle cx="40" cy="76" r="2" fill="#1e293b"/>
      <rect x="24" y="28" width="32" height="4" rx="2" fill="#1e293b"/>
      <rect x="30" y="14" width="20" height="15" rx="2" fill="#1e293b"/>
      <rect x="30" y="25" width="20" height="3" fill="#dc2626"/>
    </svg>

    <!-- Cây thông Noel có đèn nhấp nháy -->
    <svg width="92" height="118" viewBox="0 0 110 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="55" cy="136" rx="34" ry="4" fill="#cbd5e1" opacity="0.6"/>
      <rect x="47" y="114" width="16" height="22" rx="2" fill="#78350f"/>
      <polygon points="55,14 28,54 82,54" fill="#15803d"/>
      <polygon points="55,36 20,84 90,84" fill="#166534"/>
      <polygon points="55,62 12,116 98,116" fill="#14532d"/>
      <polygon points="55,2 58,10 67,10 60,15 62,23 55,18 48,23 50,15 43,10 52,10" fill="#facc15"/>
      <circle class="xmas-light" cx="46" cy="42" r="3.5" fill="#ef4444"/>
      <circle class="xmas-light" cx="64" cy="45" r="3.5" fill="#facc15"/>
      <circle class="xmas-light" cx="38" cy="70" r="4" fill="#38bdf8"/>
      <circle class="xmas-light" cx="56" cy="66" r="4" fill="#ef4444"/>
      <circle class="xmas-light" cx="72" cy="73" r="4" fill="#facc15"/>
      <circle class="xmas-light" cx="30" cy="102" r="4.5" fill="#facc15"/>
      <circle class="xmas-light" cx="50" cy="98" r="4.5" fill="#38bdf8"/>
      <circle class="xmas-light" cx="68" cy="104" r="4.5" fill="#ef4444"/>
      <circle class="xmas-light" cx="82" cy="96" r="4" fill="#facc15"/>
    </svg>
  `;

  // Gắn tiểu cảnh vào bên trong hộp thoại Đăng nhập (#login-modal)
  const loginModalBox = document.querySelector("#login-modal > div");
  if (loginModalBox) {
    loginModalBox.style.position = "relative";
    loginModalBox.style.overflow = "hidden";
    loginModalBox.appendChild(decor);
  } else {
    document.body.appendChild(decor);
  }

  // 3. Tạo nút bật/tắt hiệu ứng ở góc trái dưới
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "xmas-toggle-btn";
  toggleBtn.textContent = "❄️ Tắt hiệu ứng Noel";
  document.body.appendChild(toggleBtn);

  let snowActive = true;
  const flakes = ["❄", "❅", "❆", "•"];

  function createSnowflake() {
    if (!snowActive) return;

    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];

    const startLeft = Math.random() * 100;
    const size = Math.random() * 10 + 10;
    const duration = Math.random() * 5 + 6;

    flake.style.left = startLeft + "vw";
    flake.style.fontSize = size + "px";
    flake.style.animationDuration = duration + "s";

    container.appendChild(flake);

    setTimeout(() => {
      flake.remove();
    }, duration * 1000);
  }

  setInterval(createSnowflake, 450);

  toggleBtn.addEventListener("click", () => {
    snowActive = !snowActive;
    if (snowActive) {
      toggleBtn.textContent = "❄️ Tắt hiệu ứng Noel";
      decor.style.display = "flex";
    } else {
      toggleBtn.textContent = "🎄 Bật hiệu ứng Noel";
      container.innerHTML = "";
      decor.style.display = "none";
    }
  });
})();
