function closeMobileMenu() {
  document.getElementById("nav-menu").classList.remove("open");
}

document.addEventListener("DOMContentLoaded", async () => {
  await initAuth();
  await loadAndRenderJobs();
});