let currentStaffUser = null;

function isStaffLoggedIn() {
  return currentStaffUser !== null;
}

// Cập nhật hiển thị Avatar (ưu tiên ảnh thật, chưa có thì hiện 2 chữ cái đầu)
function applyAvatarUI(avatarUrl, initials) {
  const imgSmall = document.getElementById("user-avatar-img-small");
  const imgLarge = document.getElementById("user-avatar-img-large");
  const initSmall = document.getElementById("user-avatar-initials");
  const initLarge = document.getElementById("user-avatar-large");

  if (avatarUrl) {
    const freshUrl = `${avatarUrl}?t=${Date.now()}`;
    if (imgSmall) {
      imgSmall.src = freshUrl;
      imgSmall.style.display = "block";
    }
    if (imgLarge) {
      imgLarge.src = freshUrl;
      imgLarge.style.display = "block";
    }
    if (initSmall) initSmall.style.display = "none";
    if (initLarge) initLarge.style.display = "none";
  } else {
    if (imgSmall) imgSmall.style.display = "none";
    if (imgLarge) imgLarge.style.display = "none";
    if (initSmall) {
      initSmall.textContent = initials || "HR";
      initSmall.style.display = "flex";
    }
    if (initLarge) {
      initLarge.textContent = initials || "HR";
      initLarge.style.display = "flex";
    }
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

function openLoginModal() {
  if (isStaffLoggedIn()) {
    if (typeof showToast === "function") {
      showToast("Bạn đang đăng nhập chế độ Nhân sự (HR)");
    }
    return;
  }

  const errorEl = document.getElementById("login-error");
  const userInput = document.getElementById("login-user");
  const passInput = document.getElementById("login-pass");
  const modal = document.getElementById("login-modal");

  if (errorEl) errorEl.style.display = "none";
  if (userInput) userInput.value = "";
  if (passInput) passInput.value = "";
  if (modal) {
    modal.classList.add("open");
    setTimeout(() => {
      if (userInput) userInput.focus();
    }, 60);
  }
}

function closeLoginModal() {
  const modal = document.getElementById("login-modal");
  if (modal) modal.classList.remove("open");
}

async function handleAuthButton() {
  if (isStaffLoggedIn()) {
    if (typeof supabaseClient !== "undefined") {
      await supabaseClient.auth.signOut();
    }
    if (typeof showToast === "function") {
      showToast("Đã đăng xuất về chế độ Khách xem");
    }
  } else {
    openLoginModal();
  }
}

async function submitLogin(e) {
  e.preventDefault();
  if (typeof supabaseClient === "undefined") return;

  const email = document.getElementById("login-user").value.trim();
  const password = document.getElementById("login-pass").value.trim();
  const errorEl = document.getElementById("login-error");
  const submitBtn = e.target.querySelector('button[type="submit"]');

  if (errorEl) errorEl.style.display = "none";
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang kiểm tra...";
  }

  try {
    const { error } = await supabaseClient.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      if (errorEl) {
        errorEl.textContent = "Sai email hoặc mật khẩu nhân sự.";
        errorEl.style.display = "block";
      }
    } else {
      closeLoginModal();
      if (typeof showToast === "function") {
        showToast("Đăng nhập Nhân sự thành công");
      }
    }
  } catch (err) {
    console.error("Lỗi đăng nhập:", err);
    if (errorEl) {
      errorEl.textContent = "Không thể kết nối máy chủ đăng nhập. Vui lòng thử lại.";
      errorEl.style.display = "block";
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Đăng nhập";
    }
  }
}

// Kiểm tra đường dẫn ẩn #staff hoặc ?mode=staff
function checkStaffUrlTrigger() {
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const mode = (params.get("mode") || "").toLowerCase();

  if (hash === "#staff" || mode === "staff") {
    openLoginModal();
  }
}

// Thiết lập Combo mở đăng nhập ẩn: #staff + Ctrl/Cmd+Shift+L + chạm 5 lần Logo
function setupHiddenStaffTriggers() {
  // 1. Theo dõi khi người dùng gõ thêm #staff trên thanh địa chỉ
  window.addEventListener("hashchange", checkStaffUrlTrigger);

  // 2. Phím tắt Ctrl + Shift + L (hoặc Cmd + Shift + L trên Mac)
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      openLoginModal();
    }
  });

  // 3. Chạm / click 5 lần liên tiếp vào Logo trong vòng 1,8 giây
  const brandLink = document.querySelector(".brand");
  if (brandLink) {
    let tapCount = 0;
    let tapTimer = null;

    brandLink.addEventListener("click", (e) => {
      tapCount += 1;
      clearTimeout(tapTimer);

      if (tapCount >= 5) {
        e.preventDefault();
        tapCount = 0;
        openLoginModal();
        return;
      }

      tapTimer = setTimeout(() => {
        tapCount = 0;
      }, 1800);
    });
  }
}

// Gắn sự kiện User Dropdown & Upload Avatar (chỉ chạy 1 lần duy nhất)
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

    dropdown.addEventListener("click", (e) => {
      e.stopPropagation();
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
      if (!file || !currentStaffUser || typeof supabaseClient === "undefined") return;

      if (file.size > 2 * 1024 * 1024) {
        if (statusEl) {
          statusEl.style.color = "#dc2626";
          statusEl.textContent = "Ảnh tối đa 2MB!";
        }
        fileInput.value = "";
        return;
      }

      try {
        if (statusEl) {
          statusEl.style.color = "";
          statusEl.textContent = "Đang tải ảnh lên...";
        }

        const sb = supabaseClient;
        const rawExt = (file.name.split(".").pop() || "jpg").toLowerCase();
        const fileExt = rawExt.replace(/[^a-z0-9]/g, "") || "jpg";
        const filePath = `${currentStaffUser.id}/avatar.${fileExt}`;

        const { error: uploadError } = await sb.storage
          .from("avatars")
          .upload(filePath, file, { upsert: true });

        if (uploadError) throw uploadError;

        const { data: urlData } = sb.storage.from("avatars").getPublicUrl(filePath);
        const publicUrl = urlData.publicUrl;

        const { data: updatedData, error: updateError } = await sb.auth.updateUser({
          data: { avatar_url: publicUrl }
        });

        if (updateError) throw updateError;

        currentStaffUser = updatedData.user;
        applyAvatarUI(publicUrl, "");

        if (statusEl) {
          statusEl.style.color = "";
          statusEl.textContent = "Đã cập nhật ảnh!";
          setTimeout(() => {
            statusEl.textContent = "";
          }, 2500);
        }
        if (typeof showToast === "function") {
          showToast("Đã cập nhật ảnh đại diện");
        }
      } catch (err) {
        console.error("Lỗi upload avatar:", err);
        if (statusEl) {
          statusEl.style.color = "#dc2626";
          statusEl.textContent = `Lỗi tải ảnh: ${err.message || "Vui lòng thử lại"}`;
        }
      } finally {
        fileInput.value = "";
      }
    });
  }

  setupHiddenStaffTriggers();
});

async function initAuth() {
  if (typeof supabaseClient === "undefined") {
    console.error("Không tìm thấy supabaseClient.");
    syncAuthUI();
    return;
  }

  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    currentStaffUser = session ? session.user : null;
    syncAuthUI();

    supabaseClient.auth.onAuthStateChange((event, session) => {
      currentStaffUser = session ? session.user : null;
      syncAuthUI();
      if (
        (event === "SIGNED_IN" || event === "SIGNED_OUT") &&
        typeof loadAndRenderJobs === "function"
      ) {
        loadAndRenderJobs();
      }
    });

    checkStaffUrlTrigger();
  } catch (err) {
    console.error("Lỗi khởi tạo xác thực:", err);
    syncAuthUI();
  }
}
