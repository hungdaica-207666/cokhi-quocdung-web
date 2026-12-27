let cachedJobs = [];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Tự động làm sạch ký tự '*', '-', '•' thừa ở đầu mỗi dòng yêu cầu
function cleanBullet(str) {
  return String(str ?? "").replace(/^[\s•\-\*]+/, "").trim();
}

function renderMarquee(jobs) {
  const track = document.getElementById("marquee-track");
  if (!track) return;

  const defaultWishHtml = `
    <a href="#lixi-2027" class="marquee-item tet-only-marquee tet-wish-trigger" title="Bấm để mở bao Lì Xì 2027">
      <span class="marquee-tag"><span class="pulse-dot"></span>🧧 XUÂN 2027</span>
      <span class="tet-wish-marquee-text"><strong>KÍNH CHÚC ĐỐI TÁC &amp; ANH EM THỢ AN KHANG – THỊNH VƯỢNG – VỮNG TAY NGHỀ</strong></span>
    </a>
    <span class="marquee-sep tet-only-marquee">•</span>`;

  const jobsHtml = jobs.length
    ? jobs
        .map(
          (job) => `
          <a href="#tuyen-dung" class="marquee-item tabular">
            <span class="marquee-tag"><span class="pulse-dot"></span>TUYỂN DỤNG</span>
            <span><strong>${escapeHtml(job.title)}</strong> (SL: ${escapeHtml(job.qty)})</span>
          </a>
          <span class="marquee-sep">•</span>`
        )
        .join("")
    : `
      <a href="#dia-chi" class="marquee-item">
        <span class="marquee-tag"><span class="pulse-dot"></span>THÔNG BÁO</span>
        <span>Đang cập nhật vị trí mới — Tiếp nhận hồ sơ trực tiếp tại 198/3 Lưu Chí Hiếu hoặc Hotline 0967 046 467</span>
      </a>
      <span class="marquee-sep">•</span>`;

  const groupContent = defaultWishHtml + jobsHtml;

  track.innerHTML = `
    <div class="marquee-group">${groupContent}</div>
    <div class="marquee-group" aria-hidden="true">${groupContent}</div>
  `;
}

function renderHeroOpenJobs(jobs) {
  const wrap = document.getElementById("hero-open-jobs");
  if (!wrap) return;

  if (!jobs.length) {
    wrap.innerHTML = `<div class="hero-jobs-empty">Đang cập nhật vị trí mới — tiếp nhận hồ sơ trực tiếp</div>`;
    return;
  }

  wrap.innerHTML = jobs
    .map(
      (job) => `
      <a href="#tuyen-dung" class="hero-job-chip tabular">
        ${escapeHtml(job.title)} <span>(SL: ${escapeHtml(job.qty)})</span>
      </a>`
    )
    .join("");
}

function openQuickApplyForJob(jobId) {
  const job = cachedJobs.find((item) => Number(item.id) === Number(jobId));
  const title = job ? job.title : "";
  if (typeof openQuickApplyModal === "function") {
    openQuickApplyModal(title);
  }
}

function renderJobs(jobs) {
  const grid = document.getElementById("jobs-grid");
  if (!grid) return;

  grid.classList.toggle("single-item", jobs.length === 1);

  if (!jobs.length) {
    grid.innerHTML = `
      <div class="empty-jobs">
        Hiện chưa có vị trí tuyển dụng nào đang mở. Anh em có thể bấm
        <button
          type="button"
          style="background:none;border:none;color:var(--accent);font-weight:700;cursor:pointer;text-decoration:underline;"
          onclick="if(typeof openQuickApplyModal==='function') openQuickApplyModal('Đăng ký nhận lịch test đợt mới')"
        >
          Đăng ký nhận lịch test
        </button>
        hoặc gọi trực tiếp <strong>0967 046 467</strong>.
      </div>`;
    return;
  }

  grid.innerHTML = jobs
    .map((job) => {
      const safeId = Number(job.id);
      const reqList = Array.isArray(job.requirements) ? job.requirements : [];
      const reqItems = reqList
        .map(cleanBullet)
        .filter(Boolean)
        .map(
          (r) => `
          <li>
            <svg class="icon icon-sm" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            <span>${escapeHtml(r)}</span>
          </li>`
        )
        .join("");

      const mailSubject = encodeURIComponent("Ứng tuyển vị trí: " + (job.title || ""));

      return `
      <article class="job-card">
        <div>
          <div class="job-badges">
            <span class="job-open-pill"><span class="pulse-dot-green" style="width:6px;height:6px;"></span>Đang mở tuyển</span>
            <span class="job-qty tabular">SL: ${escapeHtml(job.qty)}</span>
          </div>
          <h3 class="job-title">${escapeHtml(job.title)}</h3>
          <div class="job-meta">
            <svg class="icon icon-sm" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
            ${escapeHtml(job.meta || "Toàn thời gian · Thi công tại dự án")}
          </div>
          <div class="job-req-label">Yêu cầu công việc</div>
          <ul class="job-req-list">${reqItems}</ul>
        </div>

        <div>
          <div class="job-actions">
            <button type="button" class="btn btn-accent btn-quick-job" onclick="openQuickApplyForJob(${safeId})">
              Ứng tuyển nhanh (30s)
            </button>
            <a class="btn btn-primary" href="mailto:quocdungnhansu@gmail.com?subject=${mailSubject}">
              Gửi Email
            </a>
            <a class="btn btn-secondary tabular" href="tel:0967046467">
              Gọi HR
            </a>
          </div>

          <div class="staff-job-actions">
            <button type="button" class="btn btn-secondary" onclick="openJobModal(${safeId})">Sửa tin</button>
            <button type="button" class="btn btn-danger-outline" onclick="deleteJob(${safeId})">Xóa tin</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

async function loadAndRenderJobs() {
  const grid = document.getElementById("jobs-grid");
  if (grid && !cachedJobs.length) {
    grid.innerHTML = `<div class="empty-jobs">Đang tải danh sách tuyển dụng...</div>`;
  }

  if (typeof supabaseClient === "undefined") {
    console.error("Không tìm thấy supabaseClient.");
    renderMarquee([]);
    renderHeroOpenJobs([]);
    if (grid) {
      grid.innerHTML = `<div class="empty-jobs">Chưa kết nối được máy chủ tuyển dụng. Vui lòng thử lại sau.</div>`;
    }
    return;
  }

  try {
    const { data, error } = await supabaseClient
      .from("jobs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    cachedJobs = data || [];
    renderMarquee(cachedJobs);
    renderHeroOpenJobs(cachedJobs);
    renderJobs(cachedJobs);
  } catch (err) {
    console.error("Lỗi tải dữ liệu tuyển dụng:", err);
    renderMarquee([]);
    renderHeroOpenJobs([]);
    if (grid) {
      grid.innerHTML = `<div class="empty-jobs">Không thể tải dữ liệu tuyển dụng. Vui lòng thử lại sau.</div>`;
    }
  }
}

function openJobModal(jobId = -1) {
  if (typeof isStaffLoggedIn !== "function" || !isStaffLoggedIn()) return;

  const modal = document.getElementById("job-modal");
  const titleEl = document.getElementById("job-modal-title");
  document.getElementById("job-edit-index").value = jobId;

  if (jobId > 0) {
    const job = cachedJobs.find((item) => Number(item.id) === Number(jobId));
    if (!job) return;
    titleEl.textContent = "Chỉnh sửa tin tuyển dụng";
    document.getElementById("job-title-input").value = job.title || "";
    document.getElementById("job-qty-input").value = job.qty || "";
    document.getElementById("job-meta-input").value = job.meta || "";
    document.getElementById("job-req-input").value = (job.requirements || [])
      .map(cleanBullet)
      .filter(Boolean)
      .join("\n");
  } else {
    titleEl.textContent = "Thêm tin tuyển dụng mới";
    document.getElementById("job-title-input").value = "";
    document.getElementById("job-qty-input").value = "05";
    document.getElementById("job-meta-input").value = "Toàn thời gian · Thi công tại dự án";
    document.getElementById("job-req-input").value = "";
  }

  if (modal) modal.classList.add("open");
}

function closeJobModal() {
  const modal = document.getElementById("job-modal");
  if (modal) modal.classList.remove("open");
}

async function saveJob(e) {
  e.preventDefault();
  if (typeof isStaffLoggedIn !== "function" || !isStaffLoggedIn()) return;

  const jobId = parseInt(document.getElementById("job-edit-index").value, 10);
  const title = document.getElementById("job-title-input").value.trim();
  const qty = document.getElementById("job-qty-input").value.trim();
  const meta = document.getElementById("job-meta-input").value.trim();
  const requirements = document
    .getElementById("job-req-input")
    .value.split("\n")
    .map(cleanBullet)
    .filter(Boolean);

  const payload = {
    title,
    qty,
    meta: meta || "Toàn thời gian · Thi công tại dự án",
    requirements: requirements.length ? requirements : ["Trao đổi cụ thể khi phỏng vấn."]
  };

  const submitBtn = e.target.querySelector('button[type="submit"]');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang lưu...";
  }

  try {
    let result;
    if (jobId > 0) {
      result = await supabaseClient.from("jobs").update(payload).eq("id", jobId);
    } else {
      result = await supabaseClient.from("jobs").insert([payload]);
    }

    if (result.error) throw result.error;

    closeJobModal();
    await loadAndRenderJobs();
    if (typeof showToast === "function") {
      showToast(jobId > 0 ? "Đã cập nhật tin tuyển dụng" : "Đã thêm tin tuyển dụng mới");
    }
  } catch (err) {
    console.error("Lỗi khi lưu tin:", err);
    alert("Lỗi khi lưu tin: " + (err.message || "Vui lòng thử lại."));
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Lưu tin tuyển dụng";
    }
  }
}

async function deleteJob(jobId) {
  if (typeof isStaffLoggedIn !== "function" || !isStaffLoggedIn()) return;
  const target = cachedJobs.find((item) => Number(item.id) === Number(jobId));
  if (!target) return;

  if (!confirm(`Bạn chắc chắn muốn xóa tin "${target.title}"?`)) return;

  try {
    const { error } = await supabaseClient.from("jobs").delete().eq("id", target.id);
    if (error) throw error;

    await loadAndRenderJobs();
    if (typeof showToast === "function") {
      showToast(`Đã xóa tin "${target.title}"`);
    }
  } catch (err) {
    console.error("Lỗi khi xóa tin:", err);
    alert("Lỗi khi xóa tin: " + (err.message || "Vui lòng thử lại."));
  }
}
