// =========================================================================
// 1. DỮ LIỆU GALLERY & QUY TRÌNH 4 BƯỚC (DỄ SỬA TẬP TRUNG TẠI ĐÂY)
// =========================================================================
const GALLERY_ITEMS = [
  {
    type: "video",
    cat: ["video", "welding"],
    tag: "Video Demo",
    title: "Thi công hàn kết cấu thép công nghiệp",
    desc: "Tư liệu minh họa công tác hàn kim loại công nghiệp với trang bị bảo hộ lao động đầy đủ.",
    poster: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80",
    src: "https://assets.mixkit.co/videos/preview/mixkit-welder-working-in-a-metal-workshop-43757-large.mp4"
  },
  {
    type: "image",
    cat: ["shipbuilding"],
    tag: "Đóng tàu",
    title: "Không gian đóng tàu chuyên dụng & kết cấu thép",
    desc: "Ảnh minh họa môi trường công trường đóng tàu quy mô lớn — sẵn sàng thay bằng ảnh thực tế.",
    src: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1100&q=80"
  },
  {
    type: "image",
    cat: ["welding"],
    tag: "Hàn & Lắp ống",
    title: "Lắp đặt hệ thống đường ống công nghiệp theo bản vẽ ISO",
    desc: "Ảnh minh họa hạng mục lắp đặt, căn chỉnh đường ống kỹ thuật trong nhà xưởng.",
    src: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=80"
  },
  {
    type: "image",
    cat: ["offshore"],
    tag: "Chế tạo Offshore",
    title: "Gia công Modules & kết cấu dầu khí ngoài khơi",
    desc: "Ảnh minh họa không gian chế tạo thiết bị và kết cấu nặng phục vụ ngành hàng hải – dầu khí.",
    src: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1100&q=80"
  },
  {
    type: "image",
    cat: ["shipbuilding", "offshore"],
    tag: "An toàn & Kỹ thuật",
    title: "Kiểm tra bản vẽ kỹ thuật & tiêu chuẩn ATLĐ",
    desc: "Ảnh minh họa công tác kiểm tra kỹ thuật và tuân thủ nghiêm ngặt an toàn lao động.",
    src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1100&q=80"
  }
];

const JOURNEY_STEPS = [
  {
    num: "01",
    pill: "5 Phút · 0₫ Chi Phí",
    title: "Tiếp nhận hồ sơ trực tiếp — Không qua môi giới",
    desc: "Ứng viên nộp hồ sơ trực tiếp tại văn phòng Cơ Khí Quốc Dũng, gửi qua Email HR, gọi Hotline hoặc điền nhanh Form 30 giây ngay trên website.",
    points: [
      "Bạn cần làm gì: Chuẩn bị thông tin tay nghề (Lắp ống, Hàn 3G/CO2...) và SĐT/Zalo liên hệ.",
      "Quốc Dũng hỗ trợ gì: Tư vấn rõ vị trí phù hợp, giải đáp chế độ ngay từ đầu — cam kết 0₫ phí.",
      "Tiếp nhận linh hoạt Thứ 2 – Thứ 7 (07:30 – 17:00) tại 198/3 Lưu Chí Hiếu, P. Rạch Dừa."
    ],
    ctaText: "Mở Form Ứng Tuyển 30 Giây",
    ctaAction: "openQuickApplyModal()",
    mockHtml: `
      <div class="ui-mock">
        <div class="ui-mock-head">
          <div>
            <div class="ui-mock-code tabular">MÃ PHIẾU: QD-APP-2027</div>
            <div class="ui-mock-title">Phiếu Tiếp Nhận Ứng Viên Trực Tiếp</div>
          </div>
          <span class="ui-mock-status"><span class="pulse-dot-green"></span>ĐANG MỞ</span>
        </div>
        <div class="mock-channel-list">
          <a class="mock-channel-item" href="#dia-chi">
            <span>Văn phòng: 198/3 Lưu Chí Hiếu, P. Rạch Dừa</span>
            <span style="color:#fb923c;">Bản đồ →</span>
          </a>
          <a class="mock-channel-item" href="mailto:quocdungnhansu@gmail.com">
            <span>Email HR: quocdungnhansu@gmail.com</span>
            <span style="color:#38bdf8;">Gửi ngay →</span>
          </a>
          <a class="mock-channel-item tabular" href="tel:0967046467">
            <span>Hotline HR: 0967 046 467</span>
            <span style="color:#4ade80;">Gọi ngay →</span>
          </a>
        </div>
        <div class="mock-fee-stamp tabular">
          <span>PHÍ HỒ SƠ &amp; TUYỂN DỤNG</span>
          <span style="font-size:15px;">0₫</span>
        </div>
      </div>
    `
  },
  {
    num: "02",
    pill: "Trong 24 – 48 Giờ",
    title: "Phỏng vấn & Sàng lọc ban đầu tại Cơ Khí Quốc Dũng",
    desc: "Bộ phận nhân sự trao đổi trực tiếp về kinh nghiệm làm việc, đối chiếu giấy tờ/chứng chỉ và sắp xếp ứng viên vào đúng vị trí dự án phù hợp năng lực.",
    points: [
      "Bạn cần làm gì: Mang theo giấy tờ cơ bản (CCCD, chứng chỉ nghề/ATLĐ nếu có) để đối chiếu.",
      "Quốc Dũng hỗ trợ gì: Đánh giá nhanh tay nghề, hướng dẫn bổ sung hồ sơ còn thiếu gọn nhẹ.",
      "Thông báo kết quả vòng sơ tuyển và chốt lịch hẹn rõ ràng qua điện thoại / Zalo."
    ],
    ctaText: "Xem Checklist Hồ Sơ Cần Chuẩn Bị",
    ctaAction: "document.getElementById('checklist-items')?.scrollIntoView({behavior:'smooth',block:'center'})",
    mockHtml: `
      <div class="ui-mock">
        <div class="ui-mock-head">
          <div>
            <div class="ui-mock-code tabular">SƠ TUYỂN NHANH · HR QUỐC DŨNG</div>
            <div class="ui-mock-title">Bảng Đánh Giá Sơ Tuyển</div>
          </div>
          <span class="ui-mock-status">CHUYỂN TEST</span>
        </div>
        <div class="screen-bars tabular">
          <div>
            <div class="screen-bar-label"><span>Đối chiếu tay nghề thực tế</span><span>100%</span></div>
            <div class="screen-bar-track"><div class="screen-bar-fill" data-target="100"></div></div>
          </div>
          <div>
            <div class="screen-bar-label"><span>Kiểm tra giấy tờ &amp; chứng chỉ</span><span>100%</span></div>
            <div class="screen-bar-track"><div class="screen-bar-fill" data-target="100"></div></div>
          </div>
          <div>
            <div class="screen-bar-label"><span>Ghép dự án phù hợp năng lực</span><span>100%</span></div>
            <div class="screen-bar-track"><div class="screen-bar-fill" data-target="100"></div></div>
          </div>
        </div>
        <div class="mock-fee-stamp">
          <span>TRẠNG THÁI HỒ SƠ</span>
          <span>ĐẠT VÒNG SƠ TUYỂN ✓</span>
        </div>
      </div>
    `
  },
  {
    num: "03",
    pill: "Theo Lịch Hẹn Thực Tế",
    title: "Đưa đi Test tay nghề tại đối tác / nhà máy",
    desc: "Ứng viên đạt vòng sàng lọc được nhân sự Cơ Khí Quốc Dũng hướng dẫn nội quy an toàn và đưa sang khu vực nhà máy đối tác thực hiện bài kiểm tra tay nghề thực tế.",
    points: [
      "Bạn cần làm gì: Có mặt đúng giờ theo lịch hẹn, tuân thủ trang phục & nội quy an toàn nhà máy.",
      "Quốc Dũng hỗ trợ gì: Nhân sự dẫn đoàn, làm thủ tục vào cổng và phổ biến quy trình test rõ ràng.",
      "Minh bạch kết quả đánh giá tay nghề — không thu bất kỳ khoản phí thi test nào."
    ],
    ctaText: "Xem Môi Trường Dự Án",
    ctaAction: "document.getElementById('doi-tac')?.scrollIntoView({behavior:'smooth'})",
    mockHtml: `
      <div class="ui-mock test-pass">
        <div class="ui-mock-head">
          <div>
            <div class="ui-mock-code tabular">SITE TEST PASS · QD-TEST-2027</div>
            <div class="ui-mock-title">Thẻ Hẹn Test Tay Nghề</div>
          </div>
          <span class="ui-mock-status">MIỄN PHÍ TEST</span>
        </div>
        <div class="pass-rows">
          <div class="pass-row"><span>Địa điểm:</span><strong>KCN Đông Xuyên / Vũng Tàu</strong></div>
          <div class="pass-row"><span>Đơn vị hỗ trợ:</span><strong>HR Quốc Dũng dẫn đoàn</strong></div>
          <div class="pass-row"><span>Yêu cầu:</span><strong>Hướng dẫn nội quy ATLĐ</strong></div>
        </div>
        <hr class="pass-divider" />
        <div class="mock-ready-banner">Không thu phí thi test · Minh bạch kết quả trực tiếp</div>
      </div>
    `
  },
  {
    num: "04",
    pill: "Chính Thức · Lâu Dài",
    title: "Hoàn thiện thủ tục, Ký HĐLĐ & Đồng hành",
    desc: "Ứng viên đạt test hoàn tất khám sức khỏe, huấn luyện ATLĐ, ký hợp đồng lao động trực tiếp với Cơ Khí Quốc Dũng, nhận đầy đủ BHLĐ và vào dự án làm việc ổn định.",
    points: [
      "Ký HĐLĐ trực tiếp với Công ty TNHH TM & DV Cơ Khí Quốc Dũng, tham gia BHXH theo luật định.",
      "Cấp phát trang bị bảo hộ lao động (BHLĐ) đầy đủ trước khi vào công trường/nhà xưởng.",
      "Đối chiếu bảng công – tăng ca – lương minh bạch hàng tháng, đồng hành xuyên suốt dự án."
    ],
    ctaText: "Xem Quyền Lợi & Phiếu Công Lương",
    ctaAction: "document.getElementById('quyen-loi')?.scrollIntoView({behavior:'smooth'})",
    mockHtml: `
      <div class="ui-mock">
        <div class="ui-mock-head">
          <div>
            <div class="ui-mock-code">CHÍNH THỨC · CƠ KHÍ QUỐC DŨNG</div>
            <div class="ui-mock-title">Bộ Quyền Lợi Nhân Sự Chính Thức</div>
          </div>
          <span class="ui-mock-status">ĐÃ XÁC THỰC</span>
        </div>
        <div class="mock-benefits-grid">
          <div class="mock-benefit-pill">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            HĐLĐ Trực Tiếp
          </div>
          <div class="mock-benefit-pill">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            BHXH Theo Luật
          </div>
          <div class="mock-benefit-pill">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            Trang Bị Đủ BHLĐ
          </div>
          <div class="mock-benefit-pill">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            Công – Lương Minh Bạch
          </div>
        </div>
        <div class="mock-ready-banner">Sẵn sàng gia nhập đội ngũ Cơ Khí Quốc Dũng</div>
      </div>
    `
  }
];

let activeStep = 0;
let journeyAutoplay = true;
let journeyTimer = null;
let activeGalleryFilter = "all";
let filteredGallery = GALLERY_ITEMS.slice();
let currentLightboxIndex = 0;
let toastTimer = null;

// =========================================================================
// 2. TIỆN ÍCH CHUNG (ESCAPE, TOAST, COPY, MENU MOBILE)
// =========================================================================
function safeHtml(str) {
  if (typeof escapeHtml === "function") return escapeHtml(str);
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  const textEl = document.getElementById("toast-text");
  if (!toast || !textEl) return;

  textEl.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg || "Đã sao chép"))
      .catch(() => fallbackCopyText(text, successMsg));
  } else {
    fallbackCopyText(text, successMsg);
  }
}

function fallbackCopyText(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg || "Đã sao chép");
  } catch (e) {
    showToast("Không thể sao chép tự động");
  }
  document.body.removeChild(ta);
}

function toggleMobileMenu() {
  const menu = document.getElementById("nav-menu");
  if (menu) menu.classList.toggle("open");
}

function closeMobileMenu() {
  const menu = document.getElementById("nav-menu");
  if (menu) menu.classList.remove("open");
}

// =========================================================================
// 3. INTERACTIVE ENGINEERING JOURNEY (4 BƯỚC)
// =========================================================================
function renderJourneyStage(stepIdx) {
  const data = JOURNEY_STEPS[stepIdx];
  const stage = document.getElementById("journey-stage");
  if (!data || !stage) return;

  stage.classList.remove("animating");
  void stage.offsetWidth;
  stage.classList.add("animating");

  const pointsHtml = data.points
    .map(
      (pt) => `
      <li>
        <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
        <span>${safeHtml(pt)}</span>
      </li>`
    )
    .join("");

  stage.innerHTML = `
    <div class="stage-left">
      <span class="stage-watermark tabular" aria-hidden="true">${data.num}</span>
      <div>
        <span class="stage-pill tabular">${safeHtml(data.pill)}</span>
        <h3>${safeHtml(data.title)}</h3>
        <p class="stage-desc">${safeHtml(data.desc)}</p>
        <ul class="stage-points">${pointsHtml}</ul>
      </div>
      <div class="stage-cta-row">
        <button type="button" class="btn btn-accent" onclick="${data.ctaAction}">
          ${safeHtml(data.ctaText)}
        </button>
      </div>
    </div>
    <div class="stage-right">${data.mockHtml}</div>
  `;

  requestAnimationFrame(() => {
    stage.querySelectorAll(".screen-bar-fill").forEach((bar) => {
      bar.style.width = `${bar.getAttribute("data-target") || 100}%`;
    });
  });

  const fillEl = document.getElementById("pipeline-fill");
  if (fillEl) {
    const pct = (stepIdx / (JOURNEY_STEPS.length - 1)) * 100;
    fillEl.style.width = `${pct}%`;
  }

  document.querySelectorAll("#pipeline-nodes .pipeline-node").forEach((node, idx) => {
    const dot = node.querySelector(".pipeline-dot");
    node.classList.toggle("active", idx === stepIdx);
    node.classList.toggle("done", idx < stepIdx);
    node.setAttribute("aria-selected", idx === stepIdx ? "true" : "false");
    if (dot) {
      if (idx < stepIdx) {
        dot.innerHTML = `<svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>`;
      } else {
        dot.textContent = JOURNEY_STEPS[idx].num;
      }
    }
  });

  document.querySelectorAll("#journey-overview .overview-card").forEach((card, idx) => {
    card.classList.toggle("active", idx === stepIdx);
  });
}

function goToStep(stepIdx, fromUser = false) {
  activeStep = (stepIdx + JOURNEY_STEPS.length) % JOURNEY_STEPS.length;
  renderJourneyStage(activeStep);
  if (fromUser && journeyAutoplay) {
    restartJourneyTimer();
  }
}

function stepJourney(dir) {
  goToStep(activeStep + dir, true);
}

function restartJourneyTimer() {
  clearInterval(journeyTimer);
  if (!journeyAutoplay) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  journeyTimer = setInterval(() => goToStep(activeStep + 1, false), 6500);
}

function toggleJourneyAutoplay() {
  journeyAutoplay = !journeyAutoplay;
  const textEl = document.getElementById("journey-autoplay-text");
  const iconEl = document.getElementById("journey-autoplay-icon");
  if (journeyAutoplay) {
    if (textEl) textEl.textContent = "Tạm dừng";
    if (iconEl) {
      iconEl.innerHTML = `<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>`;
    }
    restartJourneyTimer();
  } else {
    if (textEl) textEl.textContent = "Tự động chạy";
    if (iconEl) {
      iconEl.innerHTML = `<polygon points="5 3 19 12 5 21 5 3"/>`;
    }
    clearInterval(journeyTimer);
  }
}

function initJourney() {
  renderJourneyStage(0);
  restartJourneyTimer();
}

// =========================================================================
// 4. CHECKLIST HỒ SƠ & FAQ ACCORDION
// =========================================================================
function updateChecklist() {
  const labels = document.querySelectorAll("#checklist-items .check-label");
  const countEl = document.getElementById("checklist-count");
  const barEl = document.getElementById("checklist-bar");
  const readyBox = document.getElementById("checklist-ready-box");
  if (!countEl || !barEl || !readyBox) return;

  let done = 0;
  labels.forEach((label) => {
    const cb = label.querySelector("input");
    const isChecked = Boolean(cb && cb.checked);
    label.classList.toggle("done", isChecked);
    if (isChecked) done++;
  });

  const total = labels.length;
  const pct = total ? Math.round((done / total) * 100) : 0;
  countEl.textContent = `${done} / ${total} (${pct}%)`;
  barEl.style.width = `${pct}%`;
  readyBox.classList.toggle("show", done === total && total > 0);
}

function toggleFaq(btn) {
  const item = btn.closest(".faq-item");
  if (!item) return;
  const willOpen = !item.classList.contains("open");
  document.querySelectorAll("#faq-list .faq-item").forEach((el) => {
    el.classList.remove("open");
    const t = el.querySelector(".faq-trigger");
    if (t) t.setAttribute("aria-expanded", "false");
  });
  if (willOpen) {
    item.classList.add("open");
    btn.setAttribute("aria-expanded", "true");
  }
}

// =========================================================================
// 5. GALLERY FILTER & LIGHTBOX
// =========================================================================
function filterGallery(cat, btn) {
  activeGalleryFilter = cat;
  document.querySelectorAll("#gallery-filters .filter-btn").forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  filteredGallery =
    cat === "all" ? GALLERY_ITEMS.slice() : GALLERY_ITEMS.filter((item) => item.cat.includes(cat));
  renderGallery();
}

function renderGallery() {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;

  grid.innerHTML = filteredGallery
    .map((item, idx) => {
      const isVideo = item.type === "video";
      const thumb = isVideo ? item.poster : item.src;
      const isFeatured = activeGalleryFilter === "all" && idx === 0;
      return `
        <article
          class="media-card ${isFeatured ? "featured" : ""}"
          role="button"
          tabindex="0"
          onclick="openLightbox(${idx})"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox(${idx});}"
        >
          <img src="${safeHtml(thumb)}" alt="${safeHtml(item.title)}" loading="lazy" />
          <div class="media-overlay">
            <span class="media-tag ${isVideo ? "is-video" : ""}">${safeHtml(item.tag)}</span>
            ${
              isVideo
                ? `<div class="media-play" aria-hidden="true">
                     <svg class="icon icon-lg" style="fill:currentColor;stroke:none;margin-left:3px;" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                   </div>`
                : ""
            }
            <div class="media-caption">
              <h4>${safeHtml(item.title)}</h4>
              <p>${safeHtml(item.desc)}</p>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function openLightbox(idx) {
  currentLightboxIndex = idx;
  renderLightboxContent();
  const modal = document.getElementById("lightbox-modal");
  if (modal) modal.classList.add("open");
}

function renderLightboxContent() {
  const item = filteredGallery[currentLightboxIndex];
  const stage = document.getElementById("lightbox-stage");
  if (!item || !stage) return;

  const titleEl = document.getElementById("lightbox-title");
  const descEl = document.getElementById("lightbox-desc");
  if (titleEl) titleEl.textContent = item.title;
  if (descEl) descEl.textContent = item.desc;

  if (item.type === "video") {
    stage.innerHTML = `
      <video controls autoplay playsinline poster="${safeHtml(item.poster)}">
        <source src="${safeHtml(item.src)}" type="video/mp4" />
      </video>`;
  } else {
    stage.innerHTML = `<img src="${safeHtml(item.src)}" alt="${safeHtml(item.title)}" />`;
  }
}

function stepLightbox(dir) {
  if (!filteredGallery.length) return;
  currentLightboxIndex = (currentLightboxIndex + dir + filteredGallery.length) % filteredGallery.length;
  renderLightboxContent();
}

function closeLightbox() {
  const stage = document.getElementById("lightbox-stage");
  const modal = document.getElementById("lightbox-modal");
  if (stage) stage.innerHTML = "";
  if (modal) modal.classList.remove("open");
}

// =========================================================================
// 6. MODAL ỨNG TUYỂN NHANH 30 GIÂY
// =========================================================================
function openQuickApplyModal(roleName = "") {
  const roleInput = document.getElementById("qa-role");
  const modal = document.getElementById("quick-apply-modal");
  if (roleInput) {
    if (roleName) {
      roleInput.value = roleName;
    } else if (!roleInput.value && typeof cachedJobs !== "undefined" && cachedJobs.length) {
      roleInput.value = cachedJobs[0].title || "";
    }
  }
  if (modal) modal.classList.add("open");
}

function closeQuickApplyModal() {
  const modal = document.getElementById("quick-apply-modal");
  if (modal) modal.classList.remove("open");
}

function buildQuickApplySummary() {
  const name = (document.getElementById("qa-name")?.value || "").trim() || "(Chưa nhập)";
  const phone = (document.getElementById("qa-phone")?.value || "").trim() || "(Chưa nhập)";
  const role = (document.getElementById("qa-role")?.value || "").trim() || "Nhân sự cơ khí";
  const exp = (document.getElementById("qa-exp")?.value || "").trim() || "Trao đổi trực tiếp khi phỏng vấn";

  return {
    role,
    body:
      `HỒ SƠ ỨNG TUYỂN NHANH — CƠ KHÍ QUỐC DŨNG\n` +
      `- Họ và tên: ${name}\n` +
      `- SĐT / Zalo: ${phone}\n` +
      `- Vị trí quan tâm: ${role}\n` +
      `- Kinh nghiệm: ${exp}`
  };
}

function sendQuickApplyEmail(e) {
  e.preventDefault();
  const { role, body } = buildQuickApplySummary();
  const mailto = `mailto:quocdungnhansu@gmail.com?subject=${encodeURIComponent(
    "Ứng tuyển nhanh: " + role
  )}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
  closeQuickApplyModal();
  showToast("Đã mở ứng dụng Email với nội dung điền sẵn");
}

function copyQuickApplyText() {
  const { body } = buildQuickApplySummary();
  copyText(body, "Đã copy thông tin ứng tuyển — dán gửi Zalo/HR ngay!");
}

// =========================================================================
// 7. SPOTLIGHT, PHÍM TẮT ESC/ARROW, SCROLL REVEAL & KHỞI TẠO
// =========================================================================
function initSpotlight() {
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeQuickApplyModal();
    if (typeof closeLoginModal === "function") closeLoginModal();
    if (typeof closeJobModal === "function") closeJobModal();
    closeLightbox();
  } else if (document.getElementById("lightbox-modal")?.classList.contains("open")) {
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  }
});

function initScrollFeatures() {
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => obs.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  const progressEl = document.getElementById("scroll-progress");
  const floatingBar = document.getElementById("floating-bar");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.max(0, (scrollTop / docH) * 100)) : 0;

      if (progressEl) progressEl.style.width = `${pct}%`;
      if (floatingBar) floatingBar.classList.toggle("visible", scrollTop > 460);

      const scrollPos = scrollTop + 165;
      let currentId = "";
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) currentId = sec.id;
      });
      navLinks.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    },
    { passive: true }
  );
}

document.addEventListener("DOMContentLoaded", async () => {
  initJourney();
  renderGallery();
  updateChecklist();
  initSpotlight();
  initScrollFeatures();

  if (typeof initAuth === "function") {
    await initAuth();
  }
  if (typeof loadAndRenderJobs === "function") {
    await loadAndRenderJobs();
  }
});
