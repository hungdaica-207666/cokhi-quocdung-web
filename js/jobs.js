let cachedJobs = [];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderMarquee(jobs) {
  const track = document.getElementById("marquee-track");
  if (!jobs.length) {
    track.innerHTML = `
      <div class="marquee-group">
        <a href="#tuyen-dung" class="marquee-item">
          <span class="marquee-tag">THÔNG BÁO</span>
          <span>Hiện chưa có vị trí tuyển dụng mới — Theo dõi tại mục Tuyển dụng</span>
        </a>
      </div>`;
    return;
  }

  const itemsHtml = jobs
    .map(
      (job) => `
      <a href="#tuyen-dung" class="marquee-item">
        <span class="marquee-tag">TUYỂN DỤNG</span>
        <span><strong>${escapeHtml(job.title)}</strong> (SL: ${escapeHtml(job.qty)})</span>
      </a>
      <span class="marquee-sep">•</span>`
    )
    .join("");

  track.innerHTML = `
    <div class="marquee-group">${itemsHtml}</div>
    <div class="marquee-group" aria-hidden="true">${itemsHtml}</div>
  `;
}

function renderJobs(jobs) {
  const grid = document.getElementById("jobs-grid");
  if (!jobs.length) {
    grid.innerHTML = `<div class="empty-jobs">Hiện chưa có tin tuyển dụng nào đang mở.</div>`;
    return;
  }

  grid.innerHTML = jobs
    .map((job) => {
      const reqList = Array.isArray(job.requirements) ? job.requirements : [];
      const reqItems = reqList.map((r) => `<li>${escapeHtml(r)}</li>`).join("");
      const mailSubject = encodeURIComponent("Ứng tuyển " + job.title);

      return `
      <article class="job-card">
        <div>
          <div class="job-top">
            <h3 class="job-title">${escapeHtml(job.title)}</h3>
            <span class="job-qty">SL: ${escapeHtml(job.qty)}</span>
          </div>
          <p class="job-meta"><strong>Hình thức:</strong> ${escapeHtml(job.meta || "Toàn thời gian · Làm việc tại xưởng/văn phòng")}</p>
          <p class="job-req-label">Yêu cầu:</p>
          <ul class="job-req-list">${reqItems}</ul>
        </div>

        <div>
          <div class="actions">
            <a class="btn btn-primary" href="mailto:quocdungnhansu@gmail.com?subject=${mailSubject}">Ứng tuyển qua Email</a>
          </div>

          <div class="staff-job-actions" style="margin-top: 12px;">
            <button type="button" class="btn btn-secondary" onclick="openJobModal(${job.id})">Sửa</button>
            <button type="button" class="btn btn-danger-outline" onclick="deleteJob(${job.id})">Xóa</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

async function loadAndRenderJobs() {
  const grid = document.getElementById("jobs-grid");
  if (!cachedJobs.length) {
    grid.innerHTML = `<div class="empty-jobs">Đang tải danh sách tuyển dụng...</div>`;
  }

  const { data, error } = await supabaseClient
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Lỗi tải dữ liệu:", error.message);
    grid.innerHTML = `<div class="empty-jobs">Không thể tải dữ liệu tuyển dụng. Vui lòng thử lại sau.</div>`;
    return;
  }

  cachedJobs = data || [];
  renderMarquee(cachedJobs);
  renderJobs(cachedJobs);
}

function openJobModal(jobId = -1) {
  if (!isStaffLoggedIn()) return;
  const modal = document.getElementById("job-modal");
  const titleEl = document.getElementById("job-modal-title");
  document.getElementById("job-edit-index").value = jobId;

  if (jobId > 0) {
    const job = cachedJobs.find((item) => item.id === jobId);
    if (!job) return;
    titleEl.textContent = "Chỉnh sửa tin tuyển dụng";
    document.getElementById("job-title-input").value = job.title;
    document.getElementById("job-qty-input").value = job.qty;
    document.getElementById("job-meta-input").value = job.meta || "";
    document.getElementById("job-req-input").value = (job.requirements || []).join("\n");
  } else {
    titleEl.textContent = "Thêm tin tuyển dụng mới";
    document.getElementById("job-title-input").value = "";
    document.getElementById("job-qty-input").value = "01";
    document.getElementById("job-meta-input").value = "Toàn thời gian · Làm việc tại xưởng";
    document.getElementById("job-req-input").value = "";
  }

  modal.classList.add("open");
}

function closeJobModal() {
  document.getElementById("job-modal").classList.remove("open");
}

async function saveJob(e) {
  e.preventDefault();
  if (!isStaffLoggedIn()) return;

  const jobId = parseInt(document.getElementById("job-edit-index").value, 10);
  const title = document.getElementById("job-title-input").value.trim();
  const qty = document.getElementById("job-qty-input").value.trim();
  const meta = document.getElementById("job-meta-input").value.trim();
  const requirements = document
    .getElementById("job-req-input")
    .value.split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const payload = {
    title,
    qty,
    meta: meta || "Toàn thời gian · Làm việc tại xưởng",
    requirements: requirements.length ? requirements : ["Trao đổi cụ thể khi phỏng vấn."]
  };

  const submitBtn = e.target.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang lưu...";

  let result;
  if (jobId > 0) {
    result = await supabaseClient.from("jobs").update(payload).eq("id", jobId);
  } else {
    result = await supabaseClient.from("jobs").insert([payload]);
  }

  submitBtn.disabled = false;
  submitBtn.textContent = "Lưu tin tuyển dụng";

  if (result.error) {
    alert("Lỗi khi lưu tin: " + result.error.message);
    return;
  }

  closeJobModal();
  await loadAndRenderJobs();
}

async function deleteJob(jobId) {
  if (!isStaffLoggedIn()) return;
  const target = cachedJobs.find((item) => item.id === jobId);
  if (!target) return;

  if (confirm(`Bạn chắc chắn muốn xóa tin "${target.title}"?`)) {
    const { error } = await supabaseClient.from("jobs").delete().eq("id", jobId);
    if (error) {
      alert("Lỗi khi xóa tin: " + error.message);
      return;
    }
    await loadAndRenderJobs();
  }
}
