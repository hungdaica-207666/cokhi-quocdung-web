let currentStaffUser = null;

function isStaffLoggedIn() {
  return currentStaffUser !== null;
}

// Hàm cập nhật hiển thị Avatar (ảnh thật nếu có, không có thì hiện 2 chữ cái đầu)
function applyAvatarUI(avatarUrl, initials) {
  const imgSmall = document.getElementById("user-avatar-img-small");
  const imgLarge = document.getElementById("user-avatar-img-large");
  const initSmall = document.getElementById("user-avatar-initials");
  const initLarge = document.getElementById("user-avatar-large");

  if (avatarUrl) {
    // Thêm tham số thời gian ?t=... để trình duyệt tải ảnh mới ngay lập tức
    const freshUrl = `${avatarUrl}?t=${Date.now()}`;
    if (imgSmall) { imgSmall.src = freshUrl; imgSmall.style.display = "block"; }
    if (imgLarge) { imgLarge.src = freshUrl; imgLarge.style.display = "block"; }
    if (initSmall) initSmall.style.display = "none";
    if (initLarge) initLarge.style.display = "none";
  } else {
    if (imgSmall) imgSmall.style.display = "none";
    if (imgLarge) imgLarge.style.display = "none";
    if (initSmall) { initSmall.textContent = initials; initSmall.style.display = "flex"; }
    if (initLarge) { initLarge.textContent = initials; initLarge.style.display = "flex"; }
  }
}

function syncAuthUI() {
  const loggedIn = isStaffLoggedIn();
  document.body.classList.toggle("is-staff", loggedIn);

  const authBtn = document.getElementById("auth-btn");
  if (authBtn) {
    authBtn.textContent = loggedIn ? "Đăng xuất" : "NV Đăng nhập";
    authBtn.className = loggedIn ? "btn btn-secondary" : "btn btn-primary";
  }

  if (loggedIn && currentStaffUser) {
    const email = currentStaffUser.email || "";
    const meta = currentStaffUser.user_metadata || {};
    const rawName = meta.full_name || email.split("@")[0] || "Nhân sự";
    const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const initials = displayName.slice(0, 2).toUpperCase();

    const elName = document.getElementById("user-display-name");
    const elEmail = document.getElementById("user-display-email");
    if (elName) elName.textContent = displayName;
    if (elEmail) elEmail.textContent = email;

    applyAvatarUI(meta.avatar_url, initials);
  } else {
    const dropdown = document.getElementById("user-dropdown");
    if (dropdown) dropdown.classList.remove("open");
  }
}

// Xử lý mở menu & upload ảnh đại diện mới
document.addEventListener("DOMContentLoaded", () => {
  const avatarBtn = document.getElementById("user-avatar-btn");
  const dropdown = document.getElementById("user-dropdown");
  const fileInput = document.getElementById("avatar-file-input");
  const statusEl = document.getElementById("avatar-upload-status");

  if (avatarBtn && dropdown) {
    avatarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target) && !avatarBtn.contains(e.target)) {
        dropdown.classList.remove("open");
      }
    });
  }

  if (fileInput) {
    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file || !currentStaffUser) return;

      // Kiểm tra dung lượng tối đa 2MB
      if (file.size > 2 * 1024 * 1024) {
        if (statusEl) statusEl.textContent = "Ảnh tối đa 2MB!";
        return;
      }

      try {
        if (statusEl) statusEl.textContent = "Đang tải ảnh lên...";

        // Lấy client Supabase (hỗ trợ cả 2 tên biến phổ biến)
        // Gọi trực tiếp biến supabaseClient đã khai báo trong js/supabase-client.js
        const sb = supabaseClient;
        const fileExt = file.name.split(".").pop();
        const filePath = `${currentStaffUser.id}/avatar.${fileExt}`;

        // 1. Upload file đè lên Supabase Storage (bucket 'avatars')
        const { error: uploadError } = await sb.storage
          .from("avatars")
          .upload(filePath, file, { upsert: true });

        if (uploadError) throw uploadError;

        // 2. Lấy đường dẫn công khai của ảnh
        const { data: urlData } = sb.storage.from("avatars").getPublicUrl(filePath);
        const publicUrl = urlData.publicUrl;

        // 3. Lưu đường dẫn vào tài khoản người dùng trên Supabase Auth
        const { data: updatedData, error: updateError } = await sb.auth.updateUser({
          data: { avatar_url: publicUrl }
        });

        if (updateError) throw updateError;

        // 4. Cập nhật giao diện ngay lập tức
        currentStaffUser = updatedData.user;
        applyAvatarUI(publicUrl, "");
        if (statusEl) {
          statusEl.textContent = "Đã cập nhật ảnh!";
          setTimeout(() => { statusEl.textContent = ""; }, 2500);
        }
      } catch (err) {
        console.error("Lỗi upload avatar:", err);
        if (statusEl) {
          statusEl.textContent = `Chi tiết lỗi: ${err.message || err.error_description || JSON.stringify(err)}`;
          statusEl.style.color = "#dc2626";
        }
      } finally {
        fileInput.value = "";
      }
    });
  }
});

// Xử lý bật/tắt hộp thông tin khi bấm vào Avatar tròn
document.addEventListener("DOMContentLoaded", () => {
  const avatarBtn = document.getElementById("user-avatar-btn");
  const dropdown = document.getElementById("user-dropdown");

  if (avatarBtn && dropdown) {
    avatarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdown.classList.toggle("open");
    });

    document.addEventListener("click", (e) => {
      if (!dropdown.contains(e.target) && !avatarBtn.contains(e.target)) {
        dropdown.classList.remove("open");
      }
    });
  }
});

async function initAuth() {
  // Kiểm tra phiên đăng nhập hiện tại khi tải trang
  const { data: { session } } = await supabaseClient.auth.getSession();
  currentStaffUser = session ? session.user : null;
  syncAuthUI();

  // Tự động lắng nghe khi đăng nhập hoặc đăng xuất
  supabaseClient.auth.onAuthStateChange((_event, session) => {
    currentStaffUser = session ? session.user : null;
    syncAuthUI();
    if (typeof loadAndRenderJobs === "function") {
      loadAndRenderJobs();
    }
  });
}

async function handleAuthButton() {
  if (isStaffLoggedIn()) {
    await supabaseClient.auth.signOut();
  } else {
    document.getElementById("login-error").style.display = "none";
    document.getElementById("login-user").value = "";
    document.getElementById("login-pass").value = "";
    document.getElementById("login-modal").classList.add("open");
  }
}

function closeLoginModal() {
  document.getElementById("login-modal").classList.remove("open");
}

async function submitLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-user").value.trim();
  const password = document.getElementById("login-pass").value.trim();
  const errorEl = document.getElementById("login-error");
  const submitBtn = e.target.querySelector('button[type="submit"]');

  errorEl.style.display = "none";
  submitBtn.disabled = true;
  submitBtn.textContent = "Đang kiểm tra...";

  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  submitBtn.disabled = false;
  submitBtn.textContent = "Đăng nhập";

  if (error) {
    errorEl.textContent = "Sai email hoặc mật khẩu nhân sự.";
    errorEl.style.display = "block";
  } else {
    closeLoginModal();
  }
}
