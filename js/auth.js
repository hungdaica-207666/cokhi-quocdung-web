let currentStaffUser = null;

function isStaffLoggedIn() {
  return currentStaffUser !== null;
}

function syncAuthUI() {
  const loggedIn = isStaffLoggedIn();
  document.body.classList.toggle("is-staff", loggedIn);

  const authBtn = document.getElementById("auth-btn");
  if (authBtn) {
    authBtn.textContent = loggedIn ? "Đăng xuất" : "NV Đăng nhập";
    authBtn.className = loggedIn ? "btn btn-secondary" : "btn btn-primary";
  }

  const badgeText = document.querySelector("#staff-badge span:last-child");
  if (badgeText && loggedIn) {
    badgeText.textContent = `NV: ${currentStaffUser.email}`;
  }
}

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