/* ============================================
   RT FOODLAND — UTILITIES
   ============================================ */

const RT = {
  fmt(n) {
    return "₹" + Number(n).toLocaleString("en-IN");
  },
  get(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, val) {
    localStorage.setItem(key, JSON.stringify(val));
  },
  toast(msg, type = "info", icon = "fa-circle-info") {
    let wrap = document.querySelector(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const icons = { success: "fa-circle-check", error: "fa-circle-exclamation", info: "fa-circle-info" };
    const el = document.createElement("div");
    el.className = "toast " + type;
    el.innerHTML = `<i class="fa-solid ${icons[type] || icon}"></i><span>${msg}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.animation = "toast-in .3s ease reverse";
      setTimeout(() => el.remove(), 280);
    }, 2800);
  },
  hideLoader() {
    const l = document.querySelector(".loader-screen");
    if (l) setTimeout(() => l.classList.add("hide"), 400);
  },
  ripple(e, el) {
    const rect = el.getBoundingClientRect();
    const circle = document.createElement("span");
    const d = Math.max(rect.width, rect.height);
    circle.className = "ripple";
    circle.style.width = circle.style.height = d + "px";
    circle.style.left = (e.clientX - rect.left - d / 2) + "px";
    circle.style.top = (e.clientY - rect.top - d / 2) + "px";
    el.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  },
  qs(name) {
    return new URLSearchParams(window.location.search).get(name);
  },
  scrollReveal() {
    const els = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.style.animationPlayState = "running";
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(el => { el.style.animationPlayState = "paused"; io.observe(el); });
  }
};

// global ripple binding for all .btn elements
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn, .add-btn, .cat-chip, .filter-chip");
  if (btn) RT.ripple(e, btn);
});

window.addEventListener("load", () => {
  RT.hideLoader();
  RT.scrollReveal();
});
