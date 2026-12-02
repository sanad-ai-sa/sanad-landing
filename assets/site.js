(() => {
  const WA = "966566566977";
  // WhatsApp links with a prefilled message per button
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // chat demo: reveal messages one by one, calm pace, loop
  const chat = document.getElementById("chat");
  if (chat) {
    const msgs = [...chat.querySelectorAll(".msg")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) msgs.forEach((m) => m.classList.add("show"));
    else {
      let i = 0, timer = 0, visible = false;
      const step = () => {
        if (!visible) return;
        if (i < msgs.length) { msgs[i++].classList.add("show"); timer = setTimeout(step, 1600); }
        else { timer = setTimeout(() => { msgs.forEach((m) => m.classList.remove("show")); i = 0; timer = setTimeout(step, 900); }, 4200); }
      };
      new IntersectionObserver((e) => {
        visible = e[e.length - 1].isIntersecting;
        clearTimeout(timer);
        if (visible) timer = setTimeout(step, 500);
      }).observe(chat);
    }
  }

  // before/after curtain (section#calm): mouse, touch and keyboard. Mechanism from 10_sanad_design_test.
  // In RTL the "before" side sits on the right, so the line is measured from the right edge.
  document.querySelectorAll(".curtain").forEach((curtain) => {
    const handle = curtain.querySelector(".handle");
    if (!handle) return;
    const tagBefore = curtain.querySelector(".tag-before");
    const tagAfter = curtain.querySelector(".tag-after");
    const rtl = getComputedStyle(curtain).direction === "rtl";
    let dragging = false;
    // the line stops ~26px from each edge so the 48px knob always stays fully inside the curtain
    const lim = () => Math.max(3, Math.min(20, 2600 / (curtain.offsetWidth || 1000)));
    const setPos = (pct) => {
      const lo = lim(), hi = 100 - lo;
      pct = Math.max(lo, Math.min(hi, pct));
      const calm = (hi - pct) / (hi - lo); // 0 = all "before", 1 = all "after"
      curtain.style.setProperty("--pos", pct + "%");
      curtain.style.setProperty("--calm", calm.toFixed(3));
      // chaos stays strong until "after" covers half, then settles to zero
      curtain.style.setProperty("--k", Math.min(1, (1 - calm) * 2).toFixed(3));
      handle.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (tagBefore) tagBefore.style.opacity = pct < 24 ? 0 : 1;
      if (tagAfter) tagAfter.style.opacity = pct > 76 ? 0 : 1;
    };
    const fromEvent = (e) => {
      const r = curtain.getBoundingClientRect();
      setPos(((rtl ? r.right - e.clientX : e.clientX - r.left) / r.width) * 100);
    };
    const stop = () => { dragging = false; curtain.classList.remove("dragging"); };
    curtain.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      dragging = true;
      curtain.classList.add("dragging");
      curtain.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    curtain.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
    curtain.addEventListener("pointerup", stop);
    curtain.addEventListener("pointercancel", stop);
    curtain.addEventListener("lostpointercapture", stop);
    handle.addEventListener("keydown", (e) => {
      const now = parseFloat(handle.getAttribute("aria-valuenow")) || 50;
      const step = e.shiftKey ? 10 : 4;
      const dir = rtl ? -1 : 1; // arrows move the line the way they point
      if (e.key === "ArrowLeft") setPos(now - step * dir);
      else if (e.key === "ArrowRight") setPos(now + step * dir);
      else if (e.key === "Home") setPos(0);
      else if (e.key === "End") setPos(100);
      else return;
      e.preventDefault();
    });
    const start = parseFloat(curtain.dataset.start);
    setPos(isNaN(start) ? 50 : start);
  });

  // savings calculator: user's own numbers, honest difference
  const n = document.getElementById("c-n");
  if (n) {
    const s = document.getElementById("c-s"), p = document.getElementById("c-p");
    const fmt = (v) => new Intl.NumberFormat("ar-SA-u-nu-latn").format(Math.round(v)) + " ريال";
    const calc = () => {
      const count = Number(n.value) || 0;
      const salary = Math.max(0, Number(s.value) || 0);
      const plan = Number(p.value) || 390;
      const cost = count * salary;
      document.getElementById("c-n-out").textContent = String(count);
      document.getElementById("c-cost").textContent = fmt(cost);
      document.getElementById("c-plan").textContent = fmt(plan);
      document.getElementById("c-diff").textContent = (cost - plan < 0 ? "−" : "") + fmt(Math.abs(cost - plan));
    };
    [n, s, p].forEach((el) => el.addEventListener("input", calc));
    calc();
  }
})();
