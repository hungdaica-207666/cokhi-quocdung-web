const STORAGE_KEY = "company_demo_jobs_v1";
const AUTH_KEY = "company_demo_staff_logged_in";

const DEFAULT_JOBS = [
  {
    title: "Nhân viên Hành chính – Văn phòng",
    qty: "02",
    meta: "Toàn thời gian · Làm việc tại văn phòng",
    requirements: [
      "Tốt nghiệp Trung cấp/Cao đẳng trở lên.",
      "Thành thạo Word, Excel cơ bản, cẩn thận và đúng giờ.",
      "Ưu tiên có kinh nghiệm hành chính/tiếp nhận hồ sơ."
    ]
  },
  {
    title: "Nhân viên Kinh doanh / Tư vấn",
    qty: "03",
    meta: "Toàn thời gian · Hỗ trợ khách hàng",
    requirements: [
      "Giao tiếp rõ ràng, chủ động, thái độ lịch sự và cầu tiến.",
      "Biết tư vấn qua điện thoại/Zalo/email và theo dõi lịch hẹn.",
      "Chưa có kinh nghiệm sẽ được đào tạo quy trình."
    ]
  },
  {
    title: "Nhân viên Kho & Điều phối",
    qty: "02",
    meta: "Toàn thời gian · Tại cơ sở",
    requirements: [
      "Sức khỏe tốt, trung thực, trách nhiệm trong kiểm đếm.",
      "Biết sắp xếp hàng hóa gọn gàng và ghi chép xuất – nhập.",
      "Thuận tiện di chuyển đến khu vực Phường Đông Hòa."
    ]
  }
];

function getJobs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_JOBS));
}

function setJobs(jobs) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  renderAll();
}

function isStaffLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === "true";
}

function syncAuthUI() {
  const loggedIn = isStaffLoggedIn();
  document.body.classList.toggle("is-staff", loggedIn);
  const authBtn = document.getElementById("auth-btn");
  authBtn.textContent = loggedIn ? "Đăng xuất" : "NV Đăng nhập";
  authBtn.className = loggedIn ? "btn btn-secondary" : "btn btn-primary";
}

function handleAuthButton() {
  if (isStaffLoggedIn()) {
    sessionStorage.removeItem(AUTH_KEY);
    syncAuthUI();
  } else {
    document.getElementById("login-error").style.display = "none";
    document.getElementById("login-user").value = "hr";
    document.getElementById("login-pass").value = "123456";
    document.getElementById("login-modal").classList.add("open");
  }
}

function closeLoginModal() {
  document.getElementById("login-modal").classList.remove("open");
}

function submitLogin(e) {
  e.preventDefault();
  const user = document.getElementById("login-user").value.trim();
  const pass = document.getElementById("login-pass").value.trim();

  if (user === "hr" && pass === "123456") {
    sessionStorage.setItem(AUTH_KEY, "true");
    closeLoginModal();
    syncAuthUI();
  } else {
    document.getElementById("login-error").style.display = "block";
  }
}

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
    .map((job, idx) => {
      const reqItems = job.requirements
        .map((r) => `<li>${escapeHtml(r)}</li>`)
        .join("");
      const mailSubject = encodeURIComponent("Ứng tuyển " + job.title);

      return `
      <article class="job-card">
        <div>
          <div class="job-top">
            <h3 class="job-title">${escapeHtml(job.title)}</h3>
            <span class="job-qty">SL: ${escapeHtml(job.qty)}</span>
          </div>
          <p class="job-meta"><strong>Hình thức:</strong> ${escapeHtml(job.meta || "Toàn thời gian · Làm việc tại văn phòng")}</p>
          <p class="job-req-label">Yêu cầu:</p>
          <ul class="job-req-list">${reqItems}</ul>
        </div>

        <div>
          <div class="actions">
            <a class="btn btn-primary" href="mailto:contact@congtymau.vn?subject=${mailSubject}">Ứng tuyển qua Email</a>
          </div>

          <div class="staff-job-actions" style="margin-top: 12px;">
            <button type="button" class="btn btn-secondary" onclick="openJobModal(${idx})">Sửa</button>
            <button type="button" class="btn btn-danger-outline" onclick="deleteJob(${idx})">Xóa</button>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderAll() {
  const jobs = getJobs();
  renderMarquee(jobs);
  renderJobs(jobs);
}

function openJobModal(index = -1) {
  if (!isStaffLoggedIn()) return;
  const modal = document.getElementById("job-modal");
  const titleEl = document.getElementById("job-modal-title");
  document.getElementById("job-edit-index").value = index;

  if (index >= 0) {
    const job = getJobs()[index];
    titleEl.textContent = "Chỉnh sửa tin tuyển dụng";
    document.getElementById("job-title-input").value = job.title;
    document.getElementById("job-qty-input").value = job.qty;
    document.getElementById("job-meta-input").value = job.meta || "";
    document.getElementById("job-req-input").value = job.requirements.join("\n");
  } else {
    titleEl.textContent = "Thêm tin tuyển dụng mới";
    document.getElementById("job-title-input").value = "";
    document.getElementById("job-qty-input").value = "01";
    document.getElementById("job-meta-input").value = "Toàn thời gian · Làm việc tại văn phòng";
    document.getElementById("job-req-input").value = "";
  }

  modal.classList.add("open");
}

function closeJobModal() {
  document.getElementById("job-modal").classList.remove("open");
}

function saveJob(e) {
  e.preventDefault();
  if (!isStaffLoggedIn()) return;

  const index = parseInt(document.getElementById("job-edit-index").value, 10);
  const title = document.getElementById("job-title-input").value.trim();
  const qty = document.getElementById("job-qty-input").value.trim();
  const meta = document.getElementById("job-meta-input").value.trim();
  const requirements = document
    .getElementById("job-req-input")
    .value.split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const jobs = getJobs();
  const newJob = {
    title,
    qty,
    meta: meta || "Toàn thời gian · Làm việc tại văn phòng",
    requirements: requirements.length ? requirements : ["Trao đổi cụ thể khi phỏng vấn."]
  };

  if (index >= 0 && index < jobs.length) {
    jobs[index] = newJob;
  } else {
    jobs.unshift(newJob);
  }

  setJobs(jobs);
  closeJobModal();
}

function deleteJob(index) {
  if (!isStaffLoggedIn()) return;
  const jobs = getJobs();
  const target = jobs[index];
  if (!target) return;

  if (confirm(`Bạn chắc chắn muốn xóa tin "${target.title}"?`)) {
    jobs.splice(index, 1);
    setJobs(jobs);
  }
}

function resetDemoJobs() {
  if (!isStaffLoggedIn()) return;
  localStorage.removeItem(STORAGE_KEY);
  renderAll();
}

function closeMobileMenu() {
  document.getElementById("nav-menu").classList.remove("open");
}

syncAuthUI();
renderAll();