/* ==========================================================================
   THEME TẾT XUÂN ĐINH MÙI 2027 — CƠ KHÍ QUỐC DŨNG
   - Hoa mai vàng & hoa đào hồng rơi (tương tác gió chuột + bung nhẹ khi click)
   - Đuôi bụi sao vàng lấp lánh & cánh hoa mai mini bay theo con trỏ chuột Tết
   - Rồng Kỹ Sư Cơ Khí Cách 1B (3 ảnh tách lớp + lớp mắt/biểu cảm SVG khớp 1:1):
     + assets/images/tet/dragon-body.png (thân & đuôi ôm phía sau khung)
     + assets/images/tet/dragon-paws.png (cặp chân bám đè viền trên khung)
     + assets/images/tet/dragon-head.png (đầu kỹ sư đội nón, kính bảo hộ + mắt SVG)
   - Pháo hoa vàng kim, Đèn lồng 2 bên, Lì Xì 2027 & Marquee click mở Lì Xì
   ========================================================================== */
(function () {
  const STORAGE_THEME = "qd_tet_2027_enabled";
  const STORAGE_PETALS = "qd_tet_2027_petals"; // "light" | "heavy" | "off"

  const DRAGON_ASSETS = {
    body: "assets/images/tet/dragon-body.png",
    head: "assets/images/tet/dragon-head.png",
    paws: "assets/images/tet/dragon-paws.png"
  };

  const LANTERN_ASSETS = {
    phuc: "assets/images/tet/lantern-phuc.png",
    loc: "assets/images/tet/lantern-loc.png"
  };

  const LIXI_ASSETS = {
    closed: "assets/images/tet/lixi-closed.png",
    open: "assets/images/tet/lixi-open.png"
  };

  const BRAND_ASSETS = {
    tetLogo: "assets/images/tet/logo-tet.png",
    tetFavicon: "assets/images/tet/logo-tet.png?v=1",
    defaultLogo: "assets/images/logo.jpg",
    defaultFavicon: "assets/images/shortcuticon5.png"
  };

  let lixiTimers = [];
  let isOpeningLixi = false;

  const WISHES = [
    {
      tag: "LỘC ĐẦU XUÂN · AN TOÀN",
      title: "An Toàn Tuyệt Đối — Tay Nghề Vững Vàng",
      text: "Chúc anh em thợ cơ khí, hàn, lắp ống một năm Đinh Mùi 2027 dồi dào sức khỏe, ra công trường an toàn mỗi ngày, mỗi mối hàn đều chuẩn xác và thu nhập tăng trưởng bền vững!"
    },
    {
      tag: "LỘC ĐẦU XUÂN · PHÁT ĐẠT",
      title: "Công Việc Đều Đặn — Lương Thưởng Dồi Dào",
      text: "Kính chúc toàn thể nhân sự Cơ Khí Quốc Dũng năm mới dự án nối tiếp dự án, ngày công rủng rỉnh, gia đình êm ấm và vạn sự hanh thông!"
    },
    {
      tag: "LỘC ĐẦU XUÂN · GẮN KẾT",
      title: "Đồng Lòng Vượt Tiến Độ — Vững Bước 2027",
      text: "Chúc đội ngũ Cơ Khí Quốc Dũng luôn giữ vững tinh thần đồng đội, kỷ luật an toàn và cùng nhau chinh phục các hạng mục đóng tàu – chế tạo ngoài khơi thắng lợi rực rỡ!"
    },
    {
      tag: "LỘC ĐẦU XUÂN · ĐỐI TÁC",
      title: "Hợp Tác Bền Lâu — Thành Công Viên Mãn",
      text: "Công ty TNHH TM & DV Cơ Khí Quốc Dũng kính chúc Quý Đối tác & Khách hàng năm mới An Khang – Thịnh Vượng, vạn sự như ý và hợp tác ngày càng phát triển!"
    },
    {
      tag: "LỘC ĐẦU XUÂN · KHỞI ĐẦU MỚI",
      title: "Test Tay Nghề Một Lần Là Đạt — Nhận Việc Đúng Ý",
      text: "Chúc các anh em ứng viên đầu xuân 2027 tự tin vượt qua vòng test tay nghề, sớm gia nhập mái nhà Cơ Khí Quốc Dũng với môi trường làm việc minh bạch và ổn định lâu dài!"
    }
  ];

  const PEEK_LINES = [
    "Ê, rồng chỉ hé một xíu thôi nha!",
    "Cẩn thận có người nhìn phía sau đó!"
  ];

  const DRAGON_BOOP_LINES = [
    "Rồng kỹ sư chúc HR năm mới tuyển đâu trúng đó! ⚙️🧧",
    "Đội nón bảo hộ sẵn rồi — Khai xuân bứt phá thôi! 🪖✨",
    "Bánh răng quay đều, dự án đầy tay suốt năm 2027! 🎆"
  ];

  const EYE_OPEN_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`;

  const EYE_OFF_SVG = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a21.77 21.77 0 0 1 5.06-5.94"/>
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-3.17 4.49"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    </svg>`;

  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer =
    !window.matchMedia || window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  let isEnabled = true;
  let petalMode = prefersReduced ? "off" : "light";
  let currentWish = null;
  let lastWishIdx = -1;
  let peekLineIdx = 0;
  let boopLineIdx = 0;

  let canvas = null;
  let ctx = null;
  let rafId = null;
  let petals = [];
  let sparks = [];
  let cursorTrail = [];
  let pointer = { x: -9999, y: -9999, vx: 0, vy: 0, active: false };
  let pointerTimer = null;
  let lastTrailX = -9999;
  let lastTrailY = -9999;
  let lastTrailTime = 0;

  function loadPreferences() {
    try {
      const savedTheme = localStorage.getItem(STORAGE_THEME);
      if (savedTheme !== null) isEnabled = savedTheme === "1";

      const savedPetals = localStorage.getItem(STORAGE_PETALS);
      if (savedPetals && ["light", "heavy", "off"].includes(savedPetals)) {
        petalMode = savedPetals;
      }
    } catch (e) {}
  }

  function savePreferences() {
    try {
      localStorage.setItem(STORAGE_THEME, isEnabled ? "1" : "0");
      localStorage.setItem(STORAGE_PETALS, petalMode);
    } catch (e) {}
  }

  function notify(msg) {
    if (typeof window.showToast === "function") {
      window.showToast(msg);
    }
  }

  function copyWishText(text) {
    if (typeof window.copyText === "function") {
      window.copyText(text, "Đã sao chép lời chúc Tết — dán gửi Zalo ngay!");
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  // =========================================================================
  // 1. TẠO DOM TẾT (CANVAS, ĐÈN LỒNG, THANH ĐIỀU KHIỂN, MODAL LÌ XÌ)
  // =========================================================================
  function injectTetMarkup() {
    if (document.getElementById("tet-controls")) return;

    const wrap = document.createElement("div");
    wrap.id = "tet-theme-root";
    wrap.innerHTML = `
      <canvas id="tet-canvas" aria-hidden="true"></canvas>

      <div class="tet-lanterns">
        <button type="button" class="tet-lantern left" data-lantern="phuc" aria-label="Đèn lồng Phúc" title="Bấm nhận lời chúc Phúc đầu năm!">
          <img class="tet-lantern-img" src="${LANTERN_ASSETS.phuc}" alt="Đèn lồng Phúc" draggable="false" />
        </button>
        <button type="button" class="tet-lantern right" data-lantern="loc" aria-label="Đèn lồng Lộc" title="Bấm nhận lời chúc Lộc đầu năm!">
          <img class="tet-lantern-img" src="${LANTERN_ASSETS.loc}" alt="Đèn lồng Lộc" draggable="false" />
        </button>
      </div>

      <div class="tet-controls" id="tet-controls" aria-label="Điều khiển giao diện Tết">
        <button type="button" class="tet-ctrl-btn lixi tet-only-ctrl" id="tet-lixi-btn">
          🧧 Lì Xì 2027
        </button>
        <button type="button" class="tet-ctrl-btn tet-only-ctrl" id="tet-petals-btn">
          🌸 Hoa: Nhẹ
        </button>
        <button type="button" class="tet-ctrl-btn" id="tet-toggle-btn">
          Tắt giao diện Tết
        </button>
      </div>

      <div class="tet-lixi-backdrop" id="tet-lixi-modal">
        <div class="tet-lixi-box" role="dialog" aria-modal="true" aria-labelledby="tet-lixi-title">
          <!-- 4 họa tiết bo góc đồng & vòng hào quang xoay chậm phía sau -->
          <span class="tet-lixi-corner tl" aria-hidden="true"></span>
          <span class="tet-lixi-corner tr" aria-hidden="true"></span>
          <span class="tet-lixi-corner bl" aria-hidden="true"></span>
          <span class="tet-lixi-corner br" aria-hidden="true"></span>
          <div class="tet-lixi-sunburst" aria-hidden="true"></div>

          <button type="button" class="tet-lixi-close" id="tet-lixi-close" aria-label="Đóng">×</button>
          <span class="tet-lixi-kicker">Xuân Đinh Mùi 2027 · Cơ Khí Quốc Dũng</span>
          <h3 id="tet-lixi-title">Khai Xuân Chọn Bao Lì Xì</h3>
          <p class="tet-lixi-sub" id="tet-lixi-sub">Chọn 1 trong 3 phong bao may mắn để mở khóa lộc đầu năm</p>

          <!-- 3 Bao lì xì xếp hình cánh quạt -->
          <div class="tet-envelope-fan" id="tet-envelope-fan">
            <button type="button" class="tet-fan-card pos-left" data-slot="0" aria-label="Chọn bao lì xì An Khang">
              <div class="tet-env-visual">
                <div class="tet-env-aura" aria-hidden="true"></div>
                <img class="tet-env-img-closed" src="${LIXI_ASSETS.closed}" alt="" draggable="false" />
                <img class="tet-env-img-open" src="${LIXI_ASSETS.open}" alt="" draggable="false" />
                <div class="tet-env-flash" aria-hidden="true"></div>
                <svg class="tet-env-gear-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="7 5"/>
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#f59e0b" stroke-width="1.2" opacity="0.7"/>
                </svg>
              </div>
              <span class="tet-fan-tag">An Khang</span>
            </button>

            <button type="button" class="tet-fan-card pos-center" data-slot="1" aria-label="Chọn bao lì xì Phát Đạt">
              <div class="tet-env-visual">
                <div class="tet-env-aura" aria-hidden="true"></div>
                <img class="tet-env-img-closed" src="${LIXI_ASSETS.closed}" alt="" draggable="false" />
                <img class="tet-env-img-open" src="${LIXI_ASSETS.open}" alt="" draggable="false" />
                <div class="tet-env-flash" aria-hidden="true"></div>
                <svg class="tet-env-gear-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="7 5"/>
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#f59e0b" stroke-width="1.2" opacity="0.7"/>
                </svg>
              </div>
              <span class="tet-fan-tag">Phát Đạt</span>
            </button>

            <button type="button" class="tet-fan-card pos-right" data-slot="2" aria-label="Chọn bao lì xì Như Ý">
              <div class="tet-env-visual">
                <div class="tet-env-aura" aria-hidden="true"></div>
                <img class="tet-env-img-closed" src="${LIXI_ASSETS.closed}" alt="" draggable="false" />
                <img class="tet-env-img-open" src="${LIXI_ASSETS.open}" alt="" draggable="false" />
                <div class="tet-env-flash" aria-hidden="true"></div>
                <svg class="tet-env-gear-ring" viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#fde047" stroke-width="2.2" stroke-dasharray="7 5"/>
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#f59e0b" stroke-width="1.2" opacity="0.7"/>
                </svg>
              </div>
              <span class="tet-fan-tag">Như Ý</span>
            </button>
          </div>

          <div class="tet-wish-card" id="tet-wish-card">
            <div class="tet-wish-tag" id="tet-wish-tag"></div>
            <div class="tet-wish-title" id="tet-wish-title"></div>
            <p class="tet-wish-text" id="tet-wish-text"></p>
          </div>

          <div class="tet-lixi-actions">
            <button type="button" class="btn btn-accent" id="tet-draw-again" style="display:none;">
              🧧 Chọn bao khác
            </button>
            <button type="button" class="btn btn-secondary" id="tet-copy-wish" style="display:none;">
              📋 Copy gửi Zalo
            </button>
            <button type="button" class="btn btn-ghost-light" id="tet-lixi-done">
              Đóng
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(wrap);
    canvas = document.getElementById("tet-canvas");
    ctx = canvas ? canvas.getContext("2d") : null;
  }

  // =========================================================================
  // 2. RỒNG KỸ SƯ CƠ KHÍ CÁCH 1B (3 ẢNH TÁCH LỚP + MẮT SVG TƯƠNG TÁC)
  // =========================================================================
  function initLoginMechanicalDragon() {
    const loginModal = document.getElementById("login-modal");
    const modalBox = loginModal ? loginModal.querySelector(".modal-box") : null;
    if (!loginModal || !modalBox || modalBox.querySelector(".tet-dragon-front-layer")) return;

    // 2.1. Gắn nút Hiện / Ẩn mật khẩu ngay bên trong ô #login-pass
    const passInput = document.getElementById("login-pass");
    let passWrap = null;
    let passToggleBtn = null;
    if (passInput && !passInput.closest(".tet-pass-wrap")) {
      passWrap = document.createElement("div");
      passWrap.className = "tet-pass-wrap";
      passInput.parentNode.insertBefore(passWrap, passInput);
      passWrap.appendChild(passInput);

      passToggleBtn = document.createElement("button");
      passToggleBtn.type = "button";
      passToggleBtn.className = "tet-pass-toggle";
      passToggleBtn.id = "tet-pass-toggle";
      passToggleBtn.setAttribute("aria-label", "Hiện mật khẩu");
      passToggleBtn.setAttribute("title", "Hiện / Ẩn mật khẩu");
      passToggleBtn.innerHTML = EYE_OPEN_SVG;
      passWrap.appendChild(passToggleBtn);
    }

    // 2.2. Lớp thân, cổ-vai tích hợp & đuôi rồng ôm phía sau khung đăng nhập (z-index: 0)
    const bodyLayer = document.createElement("div");
    bodyLayer.className = "tet-dragon-body-layer";
    bodyLayer.setAttribute("aria-hidden", "true");
    bodyLayer.innerHTML = `
      <img
        class="tet-dragon-body-img"
        src="${DRAGON_ASSETS.body}"
        alt=""
        draggable="false"
      />
    `;

    // 2.3. Lớp đầu rồng + lớp SVG mắt khớp tọa độ 1:1 + cặp chân bám viền + box chat (z-index: 5)
    const frontLayer = document.createElement("div");
    frontLayer.className = "tet-dragon-front-layer";
    frontLayer.innerHTML = `
      <div class="tet-dragon-bubble show" id="tet-dragon-bubble" role="status" aria-live="polite">
        <span class="tet-bubble-badge" aria-hidden="true">🌼</span>
        <span id="tet-dragon-bubble-text">Chào HR, hôm nay tuyển toàn nhân tài nhé!</span>
      </div>

      <img
        class="tet-dragon-paws-img"
        src="${DRAGON_ASSETS.paws}"
        alt=""
        draggable="false"
      />

      <div class="tet-dragon-head-wrap" id="tet-dragon-head-btn" role="button" tabindex="0" title="Bấm vào chú Rồng Kỹ Sư!">
        <div class="tet-dragon-head-stage">
          <img
            class="tet-dragon-head-img"
            src="${DRAGON_ASSETS.head}"
            alt=""
            draggable="false"
          />

          <!-- Lớp SVG mắt & biểu cảm phủ chính xác lên 2 ô mắt trắng trên dragon-head.png -->
          <svg class="tet-dragon-face-overlay" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <defs>
              <clipPath id="drEyeClipL">
                <ellipse cx="37.1" cy="53.3" rx="5.7" ry="5.5"/>
              </clipPath>
              <clipPath id="drEyeClipR">
                <ellipse cx="62.9" cy="53.3" rx="5.7" ry="5.5"/>
              </clipPath>
              <radialGradient id="drIrisGrad" cx="45%" cy="38%" r="60%">
                <stop offset="0%" stop-color="#f59e0b"/>
                <stop offset="55%" stop-color="#7c2d12"/>
                <stop offset="100%" stop-color="#3b1206"/>
              </radialGradient>
            </defs>

            <!-- MẮT TRÁI -->
            <g clip-path="url(#drEyeClipL)">
              <g class="eye-open-l">
                <ellipse cx="37.1" cy="53.3" rx="6.0" ry="5.8" fill="#ffffff"/>
                <g class="tet-dragon-pupils">
                  <circle cx="37.1" cy="53.3" r="3.9" fill="url(#drIrisGrad)"/>
                  <circle cx="37.1" cy="53.3" r="2.2" fill="#1a0803"/>
                  <circle cx="38.4" cy="51.9" r="1.2" fill="#ffffff"/>
                  <circle cx="35.8" cy="54.8" r="0.55" fill="#fde047"/>
                </g>
                <path d="M32.2 48.8 L35.8 56.0" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.22"/>
              </g>

              <g class="eye-closed-l">
                <rect x="30" y="46" width="15" height="15" fill="#dc4c28"/>
                <path d="M32.1 53.6 Q37.1 57.6 42.1 53.6" fill="none" stroke="#4a170c" stroke-width="1.7" stroke-linecap="round"/>
              </g>

              <g class="eye-happy-l">
                <rect x="30" y="46" width="15" height="15" fill="#dc4c28"/>
                <path d="M32.1 54.8 Q37.1 49.6 42.1 54.8" fill="none" stroke="#4a170c" stroke-width="1.8" stroke-linecap="round"/>
              </g>

              <g class="eye-sad-lids">
                <path d="M30 46 L44 46 L44 48.6 L30 52.6 Z" fill="#dc4c28"/>
                <path d="M30.5 52.4 L43.5 48.6" fill="none" stroke="#4a170c" stroke-width="1.4" stroke-linecap="round"/>
              </g>
              <g class="eye-tears">
                <ellipse cx="37.1" cy="57.8" rx="4.2" ry="1.5" fill="#7dd3fc" opacity="0.92"/>
                <circle cx="34.0" cy="58.2" r="1.1" fill="#38bdf8"/>
              </g>
            </g>

            <!-- MẮT PHẢI -->
            <g clip-path="url(#drEyeClipR)">
              <g class="eye-open-r">
                <ellipse cx="62.9" cy="53.3" rx="6.0" ry="5.8" fill="#ffffff"/>
                <g class="tet-dragon-pupils">
                  <circle cx="62.9" cy="53.3" r="3.9" fill="url(#drIrisGrad)"/>
                  <circle cx="62.9" cy="53.3" r="2.2" fill="#1a0803"/>
                  <circle cx="64.2" cy="51.9" r="1.2" fill="#ffffff"/>
                  <circle cx="61.6" cy="54.8" r="0.55" fill="#fde047"/>
                </g>
                <path d="M58.0 48.8 L61.6 56.0" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round" opacity="0.22"/>
              </g>

              <g class="eye-peek-lid">
                <path d="M56 46 H70 V52.4 Q62.9 51.0 56 52.4 Z" fill="#dc4c28"/>
                <path d="M56.5 52.4 Q62.9 51.0 69.3 52.4" fill="none" stroke="#4a170c" stroke-width="1.5" stroke-linecap="round"/>
              </g>

              <g class="eye-closed-r">
                <rect x="56" y="46" width="15" height="15" fill="#dc4c28"/>
                <path d="M57.9 53.6 Q62.9 57.6 67.9 53.6" fill="none" stroke="#4a170c" stroke-width="1.7" stroke-linecap="round"/>
              </g>

              <g class="eye-happy-r">
                <rect x="56" y="46" width="15" height="15" fill="#dc4c28"/>
                <path d="M57.9 54.8 Q62.9 49.6 67.9 54.8" fill="none" stroke="#4a170c" stroke-width="1.8" stroke-linecap="round"/>
              </g>

              <g class="eye-sad-lids">
                <path d="M56 46 L70 46 L70 52.6 L56 48.6 Z" fill="#dc4c28"/>
                <path d="M56.5 48.6 L69.5 52.4" fill="none" stroke="#4a170c" stroke-width="1.4" stroke-linecap="round"/>
              </g>
              <g class="eye-tears">
                <ellipse cx="62.9" cy="57.8" rx="4.2" ry="1.5" fill="#7dd3fc" opacity="0.92"/>
                <circle cx="66.0" cy="58.2" r="1.1" fill="#38bdf8"/>
              </g>
            </g>

            <!-- Má hồng nhẹ khi vui / gõ email -->
            <g class="face-blush">
              <ellipse cx="31" cy="67.2" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.55"/>
              <ellipse cx="69" cy="67.2" rx="4.2" ry="2.2" fill="#fb7185" opacity="0.55"/>
            </g>

            <!-- Giọt mồ hôi nhỏ khi nhập sai mật khẩu -->
            <g class="face-sweat">
              <path d="M77 39 C77 39 80.5 44 80.5 46.2 A3.5 3.5 0 1 1 73.5 46.2 C73.5 44 77 39 77 39 Z" fill="#7dd3fc" stroke="#0284c7" stroke-width="0.9"/>
              <circle cx="76" cy="46.2" r="0.9" fill="#ffffff"/>
            </g>

            <!-- Tia sao vàng lấp lánh quanh nón khi đăng nhập thành công -->
            <g class="face-sparkles" fill="#fef08a" stroke="#f59e0b" stroke-width="0.5">
              <path d="M18 20 L19.4 23.6 L23 25 L19.4 26.4 L18 30 L16.6 26.4 L13 25 L16.6 23.6 Z"/>
              <path d="M84 18 L85.2 21.2 L88.4 22.4 L85.2 23.6 L84 26.8 L82.8 23.6 L79.6 22.4 L82.8 21.2 Z"/>
            </g>
          </svg>
        </div>
      </div>
    `;

    modalBox.insertBefore(bodyLayer, modalBox.firstChild);
    modalBox.appendChild(frontLayer);

    // 2.4. Logic biểu cảm & tương tác cho Rồng Kỹ Sư
    const headBtn = frontLayer.querySelector("#tet-dragon-head-btn");
    const bubbleEl = frontLayer.querySelector("#tet-dragon-bubble");
    const bubbleTextEl = frontLayer.querySelector("#tet-dragon-bubble-text");
    const userInput = document.getElementById("login-user");
    const errorEl = document.getElementById("login-error");
    const loginForm = loginModal.querySelector("form");
    const cancelTargets = loginModal.querySelectorAll(".modal-close, .modal-footer .btn-secondary");

    const ALL_MOODS = [
      "dragon-email",
      "dragon-closed",
      "dragon-peek",
      "dragon-happy",
      "dragon-sad",
      "dragon-sad-bye",
      "dragon-oops"
    ];

    let isHoveringCancel = false;
    let isHoveringEmail = false;
    let isHoveringPass = false;
    let transientLock = false;
    let transientTimer = null;
    let closeAnimTimer = null;

    function setBubble(text) {
      if (!bubbleEl || !bubbleTextEl) return;
      if (!text) {
        bubbleEl.classList.remove("show");
        return;
      }
      bubbleTextEl.textContent = text;
      bubbleEl.classList.add("show");
    }

    function setHeadPose(tx, ty, rx, ry, rot, eyeX, eyeY) {
      loginModal.style.setProperty("--head-tx", `${tx}px`);
      loginModal.style.setProperty("--head-ty", `${ty}px`);
      loginModal.style.setProperty("--head-rx", `${rx}deg`);
      loginModal.style.setProperty("--head-ry", `${ry}deg`);
      loginModal.style.setProperty("--head-rot", `${rot}deg`);
      loginModal.style.setProperty("--eye-x", `${eyeX}px`);
      loginModal.style.setProperty("--eye-y", `${eyeY}px`);
    }

    function setDragonMood(moodClass, text) {
      ALL_MOODS.forEach((cls) => loginModal.classList.remove(cls));
      if (moodClass) loginModal.classList.add(moodClass);
      if (text !== undefined) setBubble(text);
    }

    function syncContextualMood() {
      if (!isEnabled || transientLock) return;

      if (isHoveringCancel) {
        setDragonMood("dragon-sad", "Khoan đã, đi sớm vậy sao...");
        return;
      }

      const passActive = document.activeElement === passInput || isHoveringPass;
      if (passInput && passActive) {
        if (passInput.type === "text") {
          setDragonMood("dragon-peek", PEEK_LINES[peekLineIdx % PEEK_LINES.length]);
        } else {
          setDragonMood("dragon-closed", "Rồng nhắm mắt rồi, yên tâm nhập nhé!");
        }
        return;
      }

      const emailActive = document.activeElement === userInput || isHoveringEmail;
      if (userInput && emailActive) {
        setDragonMood("dragon-email", "Chào HR, hôm nay tuyển toàn nhân tài nhé!");
        return;
      }

      setDragonMood(null, "Chào HR, hôm nay tuyển toàn nhân tài nhé!");
    }

    function resetPasswordVisibility() {
      if (passInput) passInput.type = "password";
      if (passToggleBtn) {
        passToggleBtn.innerHTML = EYE_OPEN_SVG;
        passToggleBtn.setAttribute("aria-label", "Hiện mật khẩu");
      }
    }

    // Đầu (nghiêng 3D nhẹ) & con ngươi trong kính liếc mượt theo trỏ chuột
    window.addEventListener(
      "mousemove",
      (e) => {
        if (!isEnabled || !headBtn || !loginModal.classList.contains("open")) return;
        if (
          loginModal.classList.contains("dragon-closed") ||
          loginModal.classList.contains("dragon-peek") ||
          loginModal.classList.contains("dragon-sad") ||
          loginModal.classList.contains("dragon-happy")
        ) {
          return;
        }

        const rect = headBtn.getBoundingClientRect();
        if (rect.width === 0) return;

        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.55;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 260));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));

        setHeadPose(
          (nx * 4).toFixed(2),
          (ny * 2.8).toFixed(2),
          (-ny * 9).toFixed(2),
          (nx * 12).toFixed(2),
          (nx * 5.5).toFixed(2),
          (nx * 2.3).toFixed(2),
          (ny * 2.1).toFixed(2)
        );
      },
      { passive: true }
    );

    // Tương tác ô Email
    if (userInput) {
      userInput.addEventListener("mouseenter", () => {
        isHoveringEmail = true;
        syncContextualMood();
      });
      userInput.addEventListener("mouseleave", () => {
        isHoveringEmail = false;
        syncContextualMood();
      });
      userInput.addEventListener("focus", () => {
        transientLock = false;
        syncContextualMood();
      });
      userInput.addEventListener("input", () => {
        transientLock = false;
        const len = userInput.value.length;
        const look = Math.max(-1, Math.min(1, (len / 24) * 2 - 1));
        setHeadPose(
          (look * 2.5).toFixed(2),
          "2",
          "-5",
          (look * 8).toFixed(2),
          (look * 3.5).toFixed(2),
          (look * 2.1).toFixed(2),
          "1.9"
        );
        syncContextualMood();
      });
      userInput.addEventListener("blur", () => {
        setTimeout(syncContextualMood, 40);
      });
    }

    // Tương tác ô Mật khẩu & icon Hiện / Ẩn mật khẩu (Kịch bản A: Hé 1 mắt lém lỉnh)
    const passArea = passWrap || passInput;
    if (passArea && passInput) {
      passArea.addEventListener("mouseenter", () => {
        isHoveringPass = true;
        syncContextualMood();
      });
      passArea.addEventListener("mouseleave", () => {
        isHoveringPass = false;
        syncContextualMood();
      });
      passInput.addEventListener("focus", () => {
        transientLock = false;
        syncContextualMood();
      });
      passInput.addEventListener("blur", () => {
        setTimeout(syncContextualMood, 40);
      });
    }

    if (passToggleBtn && passInput) {
      passToggleBtn.addEventListener("mousedown", (e) => e.preventDefault());
      passToggleBtn.addEventListener("click", () => {
        const willShow = passInput.type === "password";
        passInput.type = willShow ? "text" : "password";
        passToggleBtn.innerHTML = willShow ? EYE_OFF_SVG : EYE_OPEN_SVG;
        passToggleBtn.setAttribute("aria-label", willShow ? "Ẩn mật khẩu" : "Hiện mật khẩu");

        if (willShow) peekLineIdx += 1;
        transientLock = false;

        if (isEnabled) {
          if (willShow) {
            setDragonMood("dragon-peek", PEEK_LINES[(peekLineIdx - 1) % PEEK_LINES.length]);
          } else {
            setDragonMood("dragon-closed", "Rồng nhắm mắt rồi, yên tâm nhập nhé!");
          }
        }
      });
    }

    // Rê chuột vào nút Hủy hoặc × -> Rồng buồn long lanh
    cancelTargets.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        isHoveringCancel = true;
        syncContextualMood();
      });
      btn.addEventListener("mouseleave", () => {
        isHoveringCancel = false;
        syncContextualMood();
      });
    });

    // Bấm vào đầu chú Rồng để chào mừng vui + bắn pháo hoa
    if (headBtn) {
      const boopDragon = () => {
        if (!isEnabled) return;
        transientLock = true;
        clearTimeout(transientTimer);
        setDragonMood("dragon-happy", DRAGON_BOOP_LINES[boopLineIdx % DRAGON_BOOP_LINES.length]);
        boopLineIdx += 1;
        const rect = headBtn.getBoundingClientRect();
        if (rect.width > 0) {
          spawnFireworkBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.25);
        }
        transientTimer = setTimeout(() => {
          transientLock = false;
          syncContextualMood();
        }, 1400);
      };
      headBtn.addEventListener("click", boopDragon);
      headBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          boopDragon();
        }
      });
    }

    if (loginForm) {
      loginForm.addEventListener("submit", () => {
        if (!isEnabled) return;
        transientLock = true;
        setDragonMood("dragon-email", "Đang kiểm tra tài khoản HR... ⚙️");
      });
    }

    // Sai mật khẩu -> Rồng giật mình lắc đầu (không bắn pháo hoa)
    if (errorEl) {
      const errObserver = new MutationObserver(() => {
        if (!isEnabled) return;
        const visible = errorEl.style.display && errorEl.style.display !== "none";
        if (visible) {
          transientLock = true;
          clearTimeout(transientTimer);
          setDragonMood("dragon-oops", "Ui, kiểm tra lại email/mật khẩu nhé!");
          transientTimer = setTimeout(() => {
            transientLock = false;
          }, 1200);
        }
      });
      errObserver.observe(errorEl, { attributes: true, attributeFilter: ["style"] });
    }

    // Theo dõi mở / đóng #login-modal cho 2 kịch bản Đăng nhập thành công & Hủy/Tắt
    let wasModalOpen = loginModal.classList.contains("open");
    const modalObserver = new MutationObserver(() => {
      const isOpen = loginModal.classList.contains("open");

      if (isOpen && !wasModalOpen) {
        clearTimeout(closeAnimTimer);
        clearTimeout(transientTimer);
        loginModal.classList.remove("tet-closing-success", "tet-closing-sad");
        isHoveringCancel = false;
        isHoveringEmail = false;
        isHoveringPass = false;
        transientLock = false;
        resetPasswordVisibility();
        setHeadPose("0", "0", "0", "0", "0", "0", "0");

        if (isEnabled) {
          setDragonMood("dragon-email", "Chào HR, hôm nay tuyển toàn nhân tài nhé!");
        }
      } else if (!isOpen && wasModalOpen) {
        isHoveringCancel = false;
        isHoveringEmail = false;
        isHoveringPass = false;

        if (isEnabled) {
          clearTimeout(closeAnimTimer);
          clearTimeout(transientTimer);

          if (document.body.classList.contains("is-staff")) {
            transientLock = true;
            loginModal.classList.remove("tet-closing-sad");
            loginModal.classList.add("tet-closing-success");
            setDragonMood("dragon-happy", "Khai xuân đại thắng! Chào mừng HR! 🎉");
            launchCelebrationFireworks();

            const rect = modalBox.getBoundingClientRect();
            if (rect.width > 0) {
              spawnFireworkBurst(rect.left + rect.width * 0.5, Math.max(60, rect.top - 40));
            }

            closeAnimTimer = setTimeout(() => {
              loginModal.classList.remove("tet-closing-success");
              transientLock = false;
              resetPasswordVisibility();
            }, 720);
          } else {
            transientLock = true;
            loginModal.classList.remove("tet-closing-success");
            loginModal.classList.add("tet-closing-sad");
            setDragonMood("dragon-sad", "Hẹn gặp lại HR sau nha...");
            requestAnimationFrame(() => loginModal.classList.add("dragon-sad-bye"));

            closeAnimTimer = setTimeout(() => {
              loginModal.classList.remove("tet-closing-sad", "dragon-sad-bye");
              transientLock = false;
              resetPasswordVisibility();
            }, 440);
          }
        } else {
          resetPasswordVisibility();
        }
      }

      wasModalOpen = isOpen;
    });

    modalObserver.observe(loginModal, { attributes: true, attributeFilter: ["class"] });
  }

  // =========================================================================
  // 3. CANVAS HOA RƠI, ĐUÔI BỤI SAO VÀNG CON TRỎ & PHÁO HOA VÀNG KIM
  // =========================================================================
  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createPetal(randomY) {
    const isMai = Math.random() < 0.58;
    const w = window.innerWidth;
    const h = window.innerHeight;
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -20 - Math.random() * 80,
      size: 6 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 0.65,
      vy: 0.75 + Math.random() * 1.15,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.02,
      alpha: 0.72 + Math.random() * 0.25,
      color: isMai ? "#facc15" : "#fda4af",
      centerColor: isMai ? "#b45309" : "#be123c"
    };
  }

  function targetPetalCount() {
    if (!isEnabled || petalMode === "off") return 0;
    const isMobile = window.innerWidth < 768;
    if (petalMode === "heavy") return isMobile ? 28 : 54;
    return isMobile ? 14 : 26;
  }

  function syncPetalsPool() {
    const target = targetPetalCount();
    if (target === 0) {
      petals = [];
      return;
    }
    while (petals.length < target) {
      petals.push(createPetal(true));
    }
    if (petals.length > target) {
      petals.length = target;
    }
  }

  function spawnCursorTrail(clientX, clientY, isClick) {
    if (!isEnabled || prefersReduced || !hasFinePointer) return;

    const originX = clientX + 18;
    const originY = clientY + 19;
    const count = isClick ? 7 : 2;
    const colors = ["#fef08a", "#fde047", "#f59e0b", "#fffbeb"];

    for (let i = 0; i < count; i++) {
      const r = Math.random();
      const kind = r < 0.28 ? "petal" : r < 0.62 ? "star" : "dot";
      const spread = isClick ? 2.6 : 0.9;
      cursorTrail.push({
        kind,
        x: originX + (Math.random() - 0.5) * (isClick ? 8 : 5),
        y: originY + (Math.random() - 0.5) * (isClick ? 8 : 5),
        vx: (Math.random() - 0.35) * spread + (isClick ? 0 : -pointer.vx * 0.025),
        vy: (Math.random() - 0.2) * spread + 0.35,
        size:
          kind === "petal"
            ? 3.2 + Math.random() * 2.2
            : kind === "star"
              ? 3.2 + Math.random() * 2.4
              : 1.3 + Math.random() * 1.4,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.14,
        life: 1,
        decay: kind === "petal" ? 0.024 + Math.random() * 0.015 : 0.032 + Math.random() * 0.022,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    if (cursorTrail.length > 65) {
      cursorTrail.splice(0, cursorTrail.length - 65);
    }
  }

  function spawnClickPetals(x, y) {
    if (!isEnabled || petalMode === "off") return;
    for (let i = 0; i < 6; i++) {
      const ang = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      const spd = 1.4 + Math.random() * 2.2;
      const p = createPetal(false);
      p.x = x;
      p.y = y;
      p.vx = Math.cos(ang) * spd;
      p.vy = Math.sin(ang) * spd - 0.8;
      p.temp = true;
      p.life = 1;
      petals.push(p);
    }
    if (petals.length > 90) {
      petals.splice(0, petals.length - 90);
    }
  }

  function spawnFireworkBurst(x, y) {
    if (!isEnabled) return;
    const colors = ["#fde047", "#f59e0b", "#fb923c", "#ef4444", "#fffbeb"];
    const count = 34;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const spd = 1.8 + Math.random() * 4.4;
      sparks.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 1.8 + Math.random() * 2.2,
        life: 1,
        decay: 0.015 + Math.random() * 0.015,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    startLoop();
  }

  function launchCelebrationFireworks() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnFireworkBurst(w * 0.28, h * 0.32);
    setTimeout(() => spawnFireworkBurst(w * 0.72, h * 0.28), 220);
    setTimeout(() => spawnFireworkBurst(w * 0.5, h * 0.22), 440);
  }

  function drawBlossom(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.globalAlpha = p.temp ? Math.max(0, p.alpha * p.life) : p.alpha;

    const lixiModal = document.getElementById("tet-lixi-modal");
    const dimFactor = lixiModal && lixiModal.classList.contains("open") ? 0.22 : 1;
    ctx.globalAlpha = (p.temp ? Math.max(0, p.alpha * p.life) : p.alpha) * dimFactor;

    const r = p.size * 0.48;
    ctx.fillStyle = p.color;
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5;
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * r, Math.sin(a) * r, r * 0.78, r * 0.55, a, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = p.centerColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTrailParticle(t) {
    ctx.save();
    ctx.translate(t.x, t.y);
    ctx.globalAlpha = Math.max(0, t.life);

    if (t.kind === "star") {
      ctx.rotate(t.angle);
      const r = t.size * (0.65 + t.life * 0.35);
      const inner = r * 0.28;
      ctx.fillStyle = t.color;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r : inner;
        const a = (Math.PI * i) / 4;
        const px = Math.cos(a) * rad;
        const py = Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    } else if (t.kind === "petal") {
      ctx.rotate(t.angle);
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.ellipse(0, 0, t.size, t.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = t.color;
      ctx.beginPath();
      ctx.arc(0, 0, t.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function tick() {
    if (!ctx || !canvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    if (!isEnabled) {
      rafId = null;
      return;
    }

    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.swayOffset += p.swaySpeed;
      p.angle += p.spin;

      if (pointer.active) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distSq = dx * dx + dy * dy;
        const radius = 120;
        if (distSq > 1 && distSq < radius * radius) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / radius) * 0.9;
          p.vx += (dx / dist) * force * 0.55 + pointer.vx * 0.035;
          p.vy += (dy / dist) * force * 0.35 + pointer.vy * 0.02;
          p.spin += dx > 0 ? 0.004 : -0.004;
        }
      }

      p.vx *= 0.965;
      p.vy += (0.95 - p.vy) * 0.02;
      p.spin = Math.max(-0.14, Math.min(0.14, p.spin * 0.99));

      p.x += p.vx + Math.sin(p.swayOffset) * 0.55;
      p.y += p.vy;

      if (p.temp) {
        p.life -= 0.012;
        if (p.life <= 0 || p.y > h + 30) {
          petals.splice(i, 1);
          continue;
        }
      } else if (p.y > h + 24 || p.x < -40 || p.x > w + 40) {
        petals[i] = createPetal(false);
        continue;
      }

      drawBlossom(p);
    }

    for (let i = cursorTrail.length - 1; i >= 0; i--) {
      const t = cursorTrail[i];
      t.x += t.vx;
      t.y += t.vy;
      t.vx *= 0.96;
      t.vy += 0.025;
      t.angle += t.spin;
      t.life -= t.decay;

      if (t.life <= 0) {
        cursorTrail.splice(i, 1);
        continue;
      }

      drawTrailParticle(t);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vx *= 0.97;
      s.vy = s.vy * 0.97 + 0.045;
      s.life -= s.decay;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (petals.length > 0 || sparks.length > 0 || cursorTrail.length > 0) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function startLoop() {
    if (!rafId && isEnabled && (petals.length > 0 || sparks.length > 0 || cursorTrail.length > 0)) {
      rafId = requestAnimationFrame(tick);
    }
  }

  // =========================================================================
  // 4. ĐIỀU KHIỂN GIAO DIỆN & MODAL LÌ XÌ 2027
  // =========================================================================
  function syncBrandIcons() {
    // 1. Đổi ảnh logo trên Topbar (và Footer nếu có dùng chung class .brand)
    document.querySelectorAll(".topbar .brand img, .footer .brand img").forEach((img) => {
      if (!img.dataset.defaultSrc) {
        img.dataset.defaultSrc = img.getAttribute("src") || BRAND_ASSETS.defaultLogo;
      }
      img.src = isEnabled ? BRAND_ASSETS.tetLogo : img.dataset.defaultSrc;
    });

    // 2. Đổi Favicon trên tab trình duyệt theo trạng thái bật/tắt Tết
    document.querySelectorAll('link[rel~="icon"]').forEach((link) => {
      if (!link.dataset.defaultHref) {
        const currentHref = link.getAttribute("href") || "";
        link.dataset.defaultHref = currentHref.includes("logo-tet")
          ? BRAND_ASSETS.defaultFavicon
          : currentHref;
      }
      link.href = isEnabled ? BRAND_ASSETS.tetFavicon : link.dataset.defaultHref;
    });
  }
  
  function syncUI() {
    document.body.classList.toggle("theme-tet", isEnabled);

    const toggleBtn = document.getElementById("tet-toggle-btn");
    const petalsBtn = document.getElementById("tet-petals-btn");
    if (toggleBtn) {
      toggleBtn.textContent = isEnabled ? "Tắt giao diện Tết" : "🧧 Bật giao diện Tết";
    }
    if (petalsBtn) {
      const labels = { light: "🌸 Hoa: Nhẹ", heavy: "🌸 Hoa: Nhiều", off: "🌸 Hoa: Tắt" };
      petalsBtn.textContent = labels[petalMode] || "🌸 Hoa: Nhẹ";
    }

    if (isEnabled) {
      resizeCanvas();
      positionLanterns();
      syncPetalsPool();
      startLoop();
    } else {
      petals = [];
      sparks = [];
      cursorTrail = [];
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (ctx && canvas) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }
  }

  function clearLixiTimers() {
    lixiTimers.forEach((id) => clearTimeout(id));
    lixiTimers = [];
    isOpeningLixi = false;
  }

  function resetEnvelopeUI() {
    clearLixiTimers();

    const fan = document.getElementById("tet-envelope-fan");
    const sub = document.getElementById("tet-lixi-sub");
    const card = document.getElementById("tet-wish-card");
    const againBtn = document.getElementById("tet-draw-again");
    const copyBtn = document.getElementById("tet-copy-wish");

    if (fan) {
      fan.style.display = "block";
      fan.classList.remove("is-picking", "is-done");
      fan.querySelectorAll(".tet-fan-card").forEach((btn) => {
        btn.classList.remove("is-selected", "is-dimmed", "is-unlocking", "is-opened");
        btn.disabled = false;
      });
    }
    if (sub) {
      sub.style.display = "block";
      sub.textContent = "Chọn 1 trong 3 phong bao may mắn để mở khóa lộc đầu năm";
    }
    if (card) card.classList.remove("show");
    if (againBtn) againBtn.style.display = "none";
    if (copyBtn) copyBtn.style.display = "none";
  }

  function openLixiModal() {
    const modal = document.getElementById("tet-lixi-modal");
    if (!modal) return;
    resetEnvelopeUI();
    modal.classList.add("open");
  }

  function closeLixiModal() {
    clearLixiTimers();
    const modal = document.getElementById("tet-lixi-modal");
    if (modal) modal.classList.remove("open");
  }

  function pickWish() {
    let idx = Math.floor(Math.random() * WISHES.length);
    if (WISHES.length > 1 && idx === lastWishIdx) {
      idx = (idx + 1) % WISHES.length;
    }
    lastWishIdx = idx;
    return WISHES[idx];
  }

  function revealWish(selectedCard) {
    const fan = document.getElementById("tet-envelope-fan");
    const sub = document.getElementById("tet-lixi-sub");
    const card = document.getElementById("tet-wish-card");
    const againBtn = document.getElementById("tet-draw-again");
    const copyBtn = document.getElementById("tet-copy-wish");
    if (!fan || !selectedCard || isOpeningLixi) return;

    isOpeningLixi = true;
    currentWish = pickWish();

    // Pha 1 (0ms): 2 bao còn lại mờ dần, bao được chọn trượt về chính giữa
    fan.classList.add("is-picking");
    fan.querySelectorAll(".tet-fan-card").forEach((btn) => {
      btn.disabled = true;
      if (btn === selectedCard) {
        btn.classList.add("is-selected");
      } else {
        btn.classList.add("is-dimmed");
      }
    });
    if (sub) sub.textContent = "Đang xoay ổ khóa cơ khí mở lộc... ⚙️";

    // Pha 2 (220ms): Rung nhẹ tích lực + vòng bánh răng quay mạnh
    lixiTimers.push(
      setTimeout(() => {
        selectedCard.classList.add("is-unlocking");
      }, 220)
    );

    // Pha 3 (480ms): Lóe ánh sáng kim loại chuyển mượt sang ảnh lixi-open.png + bắn pháo hoa
    lixiTimers.push(
      setTimeout(() => {
        selectedCard.classList.remove("is-unlocking");
        selectedCard.classList.add("is-opened");
        if (sub) sub.textContent = "✨ Lộc Xuân Đinh Mùi 2027 đã mở!";

        const rect = selectedCard.getBoundingClientRect();
        if (rect.width > 0) {
          spawnFireworkBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.42);
        }
        launchCelebrationFireworks();
      }, 480)
    );

    // Pha 4 (1150ms): Thẻ lời chúc trượt phóng to ra giữa khung
    lixiTimers.push(
      setTimeout(() => {
        const tagEl = document.getElementById("tet-wish-tag");
        const titleEl = document.getElementById("tet-wish-title");
        const textEl = document.getElementById("tet-wish-text");

        if (tagEl) tagEl.textContent = currentWish.tag;
        if (titleEl) titleEl.textContent = currentWish.title;
        if (textEl) textEl.textContent = currentWish.text;

        fan.style.display = "none";
        if (sub) sub.style.display = "none";
        if (card) card.classList.add("show");
        if (againBtn) againBtn.style.display = "inline-flex";
        if (copyBtn) copyBtn.style.display = "inline-flex";
        isOpeningLixi = false;
      }, 1150)
    );
  }

  function bindEvents() {
    const toggleBtn = document.getElementById("tet-toggle-btn");
    const petalsBtn = document.getElementById("tet-petals-btn");
    const lixiBtn = document.getElementById("tet-lixi-btn");
    const modal = document.getElementById("tet-lixi-modal");
    const closeBtn = document.getElementById("tet-lixi-close");
    const doneBtn = document.getElementById("tet-lixi-done");
    const againBtn = document.getElementById("tet-draw-again");
    const copyBtn = document.getElementById("tet-copy-wish");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        isEnabled = !isEnabled;
        savePreferences();
        syncUI();
        notify(isEnabled ? "Đã bật giao diện Tết Xuân 2027" : "Đã chuyển về giao diện tiêu chuẩn");
      });
    }

    if (petalsBtn) {
      petalsBtn.addEventListener("click", () => {
        const order = ["light", "heavy", "off"];
        petalMode = order[(order.indexOf(petalMode) + 1) % order.length];
        savePreferences();
        syncUI();
      });
    }

    if (lixiBtn) lixiBtn.addEventListener("click", openLixiModal);

    // Bấm vào dòng chúc vàng trên Marquee -> Mở bao Lì Xì 2027
    document.addEventListener("click", (e) => {
      const wishTrigger = e.target && e.target.closest(".tet-wish-trigger");
      if (wishTrigger && isEnabled) {
        e.preventDefault();
        openLixiModal();
      }
    });

    document.querySelectorAll(".tet-lantern").forEach((lantern) => {
      lantern.addEventListener("click", () => {
        if (!isEnabled) return;
        lantern.classList.remove("is-ringing");
        void lantern.offsetWidth;
        lantern.classList.add("is-ringing");
        setTimeout(() => lantern.classList.remove("is-ringing"), 720);

        const rect = lantern.getBoundingClientRect();
        if (rect.width > 0) {
          spawnFireworkBurst(rect.left + rect.width * 0.5, rect.top + rect.height * 0.48);
        }

        const isPhuc = lantern.getAttribute("data-lantern") === "phuc";
        notify(
          isPhuc
            ? "🏮 Đón PHÚC 2027 — Chúc anh em thợ & đối tác vạn sự bình an!"
            : "🏮 Đón LỘC 2027 — Chúc Cơ Khí Quốc Dũng tấn tài tấn lộc!"
        );
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLixiModal);
    if (doneBtn) doneBtn.addEventListener("click", closeLixiModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeLixiModal();
      });
    }

    document.querySelectorAll("#tet-envelope-fan .tet-fan-card").forEach((cardBtn) => {
      cardBtn.addEventListener("click", () => revealWish(cardBtn));
    });

    if (againBtn) {
      againBtn.addEventListener("click", () => {
        resetEnvelopeUI();
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        if (!currentWish) return;
        const msg =
          `🧧 CHÚC MỪNG NĂM MỚI XUÂN ĐINH MÙI 2027 — CƠ KHÍ QUỐC DŨNG\n` +
          `${currentWish.title}\n` +
          `${currentWish.text}`;
        copyWishText(msg);
      });
    }

    window.addEventListener(
      "mousemove",
      (e) => {
        if (!isEnabled) return;

        pointer.vx = pointer.x > -9000 ? e.clientX - pointer.x : 0;
        pointer.vy = pointer.y > -9000 ? e.clientY - pointer.y : 0;
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        clearTimeout(pointerTimer);
        pointerTimer = setTimeout(() => {
          pointer.active = false;
        }, 160);

        const now = performance.now();
        const dx = e.clientX - lastTrailX;
        const dy = e.clientY - lastTrailY;
        if (dx * dx + dy * dy >= 81 || now - lastTrailTime > 42) {
          lastTrailX = e.clientX;
          lastTrailY = e.clientY;
          lastTrailTime = now;
          spawnCursorTrail(e.clientX, e.clientY, false);
          startLoop();
        }
      },
      { passive: true }
    );

    window.addEventListener(
      "click",
      (e) => {
        if (!isEnabled) return;
        spawnCursorTrail(e.clientX, e.clientY, true);
        startLoop();

        if (petalMode === "off") return;
        if (e.target && e.target.closest("button, a, input, textarea, select, label")) return;
        spawnClickPetals(e.clientX, e.clientY);
        startLoop();
      },
      { passive: true }
    );

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLixiModal();
    });

    window.addEventListener(
      "resize",
      () => {
        if (!isEnabled) return;
        resizeCanvas();
        positionLanterns();
        syncPetalsPool();
      },
      { passive: true }
    );
  }

  function initTetTheme() {
    loadPreferences();
    injectTetMarkup();
    initLoginMechanicalDragon();
    bindEvents();
    syncUI();

    const preloadOpen = new Image();
    preloadOpen.src = LIXI_ASSETS.open;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTetTheme);
  } else {
    initTetTheme();
  }
})();

function positionLanterns() {
    const lanterns = document.querySelector(".tet-lanterns");
    if (!lanterns) return;
    const anchor = document.querySelector(".hiring-marquee") || document.querySelector(".topbar");
    if (!anchor) return;
    const anchorRect = anchor.getBoundingClientRect();
    const bodyRect = document.body.getBoundingClientRect();
    const topPx = Math.max(0, Math.round(anchorRect.bottom - bodyRect.top - 4));
    lanterns.style.setProperty("--tet-lantern-top", `${topPx}px`);
  }
