// The Saturday Problem pages: the station's dot field, Tokyo clock and scroll reveals, without the full app.
(function bg() {
  const c = document.getElementById("bg"); if (!c) return;
  const x = c.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1); let W, H, t = 0, mx = -1e4, my = -1e4;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, G = 26;
  const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px"; };
  addEventListener("resize", size); addEventListener("pointermove", (e) => { mx = e.clientX * dpr; my = e.clientY * dpr; }); size();
  (function frame() {
    t += 0.01; x.clearRect(0, 0, W, H); const g = G * dpr, R = 150 * dpr;
    for (let y = g / 2; y < H; y += g) for (let X = g / 2; X < W; X += g) {
      const dx = X - mx, dy = y - my, d = Math.hypot(dx, dy), k = Math.max(0, 1 - d / R);
      const wave = 0.5 + 0.5 * Math.sin(X * 0.004 + y * 0.003 + t);
      const px = X + (d ? dx / d : 0) * k * 10 * dpr, py = y + (d ? dy / d : 0) * k * 10 * dpr;
      x.fillStyle = k > 0.02 ? `rgba(200,255,77,${0.15 + k * 0.7})` : `rgba(236,235,230,${0.05 + wave * 0.06})`;
      x.beginPath(); x.arc(px, py, (0.7 + k * 1.8) * dpr, 0, 6.283); x.fill();
    }
    if (!still) requestAnimationFrame(frame);
  })();
})();
(function hud() {
  const el = document.getElementById("clock"); if (!el) return;
  const tick = () => { el.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Tokyo" }); }; tick(); setInterval(tick, 1000);
})();
(function reveals() {
  const els = document.querySelectorAll(".reveal"); if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
  els.forEach((el, i) => { el.style.transitionDelay = Math.min(i, 5) * 60 + "ms"; io.observe(el); });
})();
(function breakdown() {
  document.documentElement.classList.add("js");
  const root = document.querySelector(".rwp"), btn = document.getElementById("split"); if (!root || !btn) return;
  const store = { get(k) { try { return localStorage.getItem("noah.sp." + k); } catch { return null; } }, set(k, v) { try { localStorage.setItem("noah.sp." + k, v); } catch {} } };
  const chips = [...root.querySelectorAll(".fchip")];
  const filter = (subj) => { chips.forEach((c) => c.classList.toggle("on", c.dataset.f === subj));
    root.querySelectorAll(".step").forEach((s) => { s.hidden = subj !== "all" && s.dataset.subj !== subj; }); store.set("f", subj); };
  const set = (on) => { root.classList.toggle("split", on); btn.setAttribute("aria-pressed", on); btn.textContent = on ? "Merge back into one problem" : "Break it down by subject"; store.set("on", on ? "1" : "0"); };
  btn.addEventListener("click", () => set(!root.classList.contains("split")));
  chips.forEach((c) => c.addEventListener("click", () => filter(c.dataset.f)));
  set(store.get("on") === "1"); filter(store.get("f") && chips.some((c) => c.dataset.f === store.get("f")) ? store.get("f") : "all");
})();
