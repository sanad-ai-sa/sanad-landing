/* بطاقات الباقات: كومة ثلاثية الأبعاد تتحرك بيد الزائر بس (عادل 11-12-2026).
   الشكل من Card Swap والحركة من Stack في React Bits (https://reactbits.dev/components/card-swap و/stack،
   رخصة المستودع MIT + Commons Clause، assets/LICENSE_ReflectiveCard.md). الكود هنا مكتوب من الصفر بـ JS عادي بدون مكتبات.
   - ما فيه دوران تلقائي أبدًا: الزائر يسحب البطاقة الأمامية ويرميها بأي اتجاه فتروح ورا، أو يضغط بطاقة خلفية فتجي قدّام.
   - أول ما يوصل الزائر للقسم (مرة وحدة): البطاقات تنفرد من ورا الأمامية. هذا هو تلميح إن الكومة تتحرك.
   - على الأجهزة اللي فيها ماوس: الكومة تميل شوي مع المؤشر (parallax) وتنفرج شوي لما يمر عليها.
   - تحسين تدريجي: بدون JS، أو مع prefers-reduced-motion، أو لو صار خطأ، تبقى الشبكة العادية جنب بعض.
   - البطاقات ما تنسخ ولا يتغير محتواها: كلها في الصفحة، واللي ورا الأمامية inert (ما ينوصل لها بالتاب ولا تنضغط أزرارها).
   - «سند» 99 (أول بطاقة في الصفحة) قدّام أول ما تفتح الصفحة.
   - الأزرار والروابط داخل البطاقة الأمامية تشتغل عادي: السحب ما يبدأ منها، وما يبدأ إلا بعد 8 بكسل حركة.
   - الكيبورد وقارئ الشاشة: الكومة نفسها تاخذ تركيز، والأسهم أو Enter أو المسافة ترسل الأمامية ورا. بدون أي نص ظاهر.
   - العربي: الكومة تنفرد لليسار، والإنجليزي لليمين (نفس الحسبة بإشارة معكوسة، ومحتوى البطاقة باتجاهه). */
(function () {
  "use strict";
  var root = document.querySelector("#pricing .plans");
  if (!root || !window.matchMedia || !("animate" in Element.prototype)) return;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduce.matches) return;

  var cards = Array.prototype.slice.call(root.children).filter(function (c) { return c.classList.contains("plan"); });
  var n = cards.length;
  if (n < 2) return;
  var sx = getComputedStyle(root).direction === "rtl" ? -1 : 1;   // جهة انفراد البطاقات الخلفية
  var AR = (document.documentElement.lang || "").indexOf("ar") === 0;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var SPRING = "cubic-bezier(.34,1.35,.5,1)";                      // ارتداد خفيف (bounce تقريبًا 0.35)
  var order = cards.slice();                                       // order[0] = الأمامية
  var g = { W: 0, H: 0, dx: 0, dy: 0, dz: 0, skew: 0, pad: 0, bottom: 0 };
  var ROOM = 12;                                                   // مسافة حول الكومة للميلان مع المؤشر
  var view = { spread: 1, px: 0, py: 0, fan: 1 }, aim = { spread: 1, px: 0, py: 0 };
  var busy = false, live = false, raf = 0, queued = 0, guard = 0;
  var hasInert = "inert" in HTMLElement.prototype;

  // موقع البطاقة رقم i في الكومة (0 = قدّام)
  function slot(i) {
    var f = view.fan * view.spread, k = 1 + i * 0.9;
    return { x: sx * i * (g.dx * f + g.W * 0.0175 * view.fan) + view.px * 7 * k, y: -i * g.dy * f + view.py * 5 * k, z: -i * g.dz * view.fan, r: 0, s: 1 - i * 0.035 * view.fan };
  }
  function tf(p) {
    return "translate3d(" + p.x.toFixed(1) + "px," + p.y.toFixed(1) + "px," + p.z.toFixed(1) + "px) rotate(" + (p.r || 0).toFixed(2) + "deg) skewY(" + (sx * g.skew) + "deg) scale(" + (p.s || 1).toFixed(3) + ")";
  }
  function place(el, i) {
    el.style.transform = tf(slot(i));
    el.style.zIndex = String(n - i);
    el.style.filter = i ? "brightness(" + (1 - i * 0.05).toFixed(2) + ") saturate(" + (1 - i * 0.12).toFixed(2) + ")" : "";
  }
  function anim(el, frames, ms, ease, delay) {
    el.style.transform = frames[frames.length - 1];
    try {
      return el.animate(frames.map(function (t) { return { transform: t }; }), { duration: ms, easing: ease, delay: delay || 0, fill: "backwards" }).finished.catch(function () {});
    } catch (e) { return Promise.resolve(); }
  }

  // ── المقاسات: عرض واحد للكل (لحد 600 عشان البطاقة الطويلة تنقرا كاملة في الشاشة)، والطول = أطول بطاقة،
  //    والمسافات تصغر على الجوال فما ينقص شي عند 390
  function measure() {
    var ps = getComputedStyle(root.parentNode);
    var avail = root.parentNode.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight), narrow = avail < 600;
    g.dx = narrow ? 14 : 60; g.dy = narrow ? 22 : 70; g.dz = narrow ? 40 : 90; g.skew = narrow ? 3 : 6;
    g.W = Math.min(600, Math.floor(avail - (n - 1) * g.dx - (narrow ? 6 : 24)));
    cards.forEach(function (c) { c.style.width = g.W + "px"; c.style.height = "auto"; });
    g.H = Math.max.apply(null, cards.map(function (c) { return c.offsetHeight; }));
    g.pad = Math.ceil(Math.tan(g.skew * Math.PI / 180) * g.W / 2) + 14;
    g.bottom = g.pad;
    cards.forEach(function (c) { c.style.height = g.H + "px"; c.style.bottom = g.bottom + "px"; });
    root.style.width = (g.W + (n - 1) * g.dx) + "px";
    root.style.height = (g.H + (n - 1) * g.dy + g.pad * 2) + "px";
    fit();
  }
  // الصندوق على قد البطاقات بالضبط: نفردها لأقصى حد (مع انفراج المرور للماوس)، ونقيس أعلى وأسفل نقطة
  // بعد العمق والميلان والتصغير، ونشيل الفراغ الزايد فوق وتحت (كان فيه فراغ كبير فوق الكومة)
  function fit() {
    var keep = { fan: view.fan, spread: view.spread, px: view.px, py: view.py };
    view.fan = 1; view.spread = fine ? 1.12 : 1; view.px = view.py = 0;
    for (var k = 0; k < 2; k++) {   // مرتين: نقطة المنظور في نص الصندوق وتتغير مع طوله
      order.forEach(place);
      var rr = root.getBoundingClientRect(), top = Infinity, bot = -Infinity;
      cards.forEach(function (c) { var r = c.getBoundingClientRect(); top = Math.min(top, r.top); bot = Math.max(bot, r.bottom); });
      var t = Math.round(top - rr.top) - ROOM, b = Math.round(rr.bottom - bot) - ROOM;
      g.bottom -= b;
      root.style.height = (rr.height - t - b) + "px";
      cards.forEach(function (c) { c.style.bottom = g.bottom + "px"; });
    }
    view.fan = keep.fan; view.spread = keep.spread; view.px = keep.px; view.py = keep.py;
    order.forEach(place);
  }
  function remeasure() { if (!live) return; if (busy) { setTimeout(remeasure, 400); return; } measure(); }

  // ── الأمامية بس توصل لها الكيبورد والماوس، والباقي في الصفحة (inert، أو aria-hidden وtabindex=-1 للمتصفحات القديمة)
  function setInert() {
    order.forEach(function (c, i) {
      var back = i > 0;
      if (hasInert) c.inert = back;
      else {
        if (back) c.setAttribute("aria-hidden", "true"); else c.removeAttribute("aria-hidden");
        c.style.pointerEvents = back ? "none" : "";
        c.querySelectorAll("a,button").forEach(function (f) { if (back) f.setAttribute("tabindex", "-1"); else f.removeAttribute("tabindex"); });
      }
    });
    var h = order[0].querySelector("h3[id]");
    if (h) root.setAttribute("aria-describedby", h.id);   // قارئ الشاشة يقول اسم الباقة الأمامية
  }

  // ── الأمامية تروح ورا (بعد رمي، أو من الكيبورد) والباقي يتقدم خطوة
  // busy = فيه حركة شغالة. ضغطات الكيبورد السريعة تنحفظ (لحد 3) وتمشي ورا بعض، والحارس يفك القفل لو علقت حركة.
  function lock() { busy = true; clearTimeout(guard); guard = setTimeout(unlock, 2500); }
  function unlock() {
    clearTimeout(guard); busy = false;
    if (queued > 0 && live) { queued--; sendBack(); }
  }
  function sendBack(thrown) {
    if (busy) { if (!thrown && queued < 3) queued++; return Promise.resolve(); }
    lock();
    var front = order[0];
    var p0 = thrown || { x: sx * g.W * 0.8, y: g.H * 0.1, z: 0, r: sx * 10, s: 1 };
    var out = anim(front, [front.style.transform, tf(p0)], thrown ? 300 : 420, "cubic-bezier(.2,.7,.3,1)");
    order.push(order.shift());
    order.forEach(function (c, i) {
      if (c === front) return;
      var a = c.style.transform; place(c, i);
      anim(c, [a, c.style.transform], 820, SPRING, 80 + i * 70);
    });
    setInert();
    return out.then(function () {
      place(front, n - 1);
      var to = front.style.transform;
      return anim(front, [tf(p0), to], 780, SPRING);
    }).then(unlock);
  }

  // ── بطاقة خلفية انضغطت: تجي قدّام (والترتيب يدور)
  function bringToFront(card) {
    var k = order.indexOf(card);
    if (k <= 0 || busy) return;
    lock();
    order = order.slice(k).concat(order.slice(0, k));
    var all = order.map(function (c, i) { var a = c.style.transform; place(c, i); return anim(c, [a, c.style.transform], 760, SPRING, i * 50); });
    setInert();
    Promise.all(all).then(unlock);
  }
  function backCardAt(x, y) {
    // البطاقات الخلفية inert فما تنلقط، فنفكها لحظة ونسأل المتصفح وش البطاقة الظاهرة فوق عند النقطة (المستطيلات تتداخل مع الميلان)
    var back = order.slice(1), hit = null;
    back.forEach(function (c) { if (hasInert) c.inert = false; else c.style.pointerEvents = ""; });
    try { var el = document.elementFromPoint(x, y); hit = el && el.closest ? el.closest(".plan") : null; }
    finally { back.forEach(function (c) { if (hasInert) c.inert = true; else c.style.pointerEvents = "none"; }); }
    return hit && back.indexOf(hit) >= 0 ? hit : null;
  }

  // ── السحب والرمي (الماوس بأي اتجاه؛ اللمس: الأفقي سحب، والعمودي يبقى تمرير للصفحة)
  var drag = null, tap = null, swallowUntil = 0;
  var NO_DRAG = "a,button,input,select,textarea,label,summary,[contenteditable]";
  function onDown(e) {
    if (busy || !live || e.button > 0) return;
    var front = order[0];
    if (!front.contains(e.target)) { tap = { id: e.pointerId, x: e.clientX, y: e.clientY }; return; }   // ضغطة برا الأمامية: يمكن على خلفية
    if (e.target.closest && e.target.closest(NO_DRAG)) return;
    drag = { id: e.pointerId, x0: e.clientX, y0: e.clientY, on: false, samples: [], type: e.pointerType };
  }
  function onMove(e) {
    if (tap && e.pointerId === tap.id && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > 8) tap = null;
    if (!drag || e.pointerId !== drag.id) return;
    var dx = e.clientX - drag.x0, dy = e.clientY - drag.y0;
    if (!drag.on) {
      if (Math.hypot(dx, dy) < 8) return;
      if (drag.type !== "mouse" && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }   // نية تمرير عمودي
      drag.on = true;
      try { order[0].setPointerCapture(e.pointerId); } catch (err) { /* */ }
      root.classList.add("is-dragging");
    }
    var s = slot(0);
    order[0].style.transform = tf({ x: s.x + dx, y: s.y + dy, z: 0, r: dx * 0.05, s: 1 });
    drag.samples.push({ x: dx, y: dy, t: e.timeStamp });
    if (drag.samples.length > 6) drag.samples.shift();
    e.preventDefault();
  }
  function snapBack() {
    var c = order[0], a = c.style.transform; place(c, 0);
    return anim(c, [a, c.style.transform], 520, SPRING);
  }
  function onUp(e) {
    if (tap && e.pointerId === tap.id) {
      var t = tap; tap = null;
      var c = backCardAt(t.x, t.y);
      if (c) { swallowUntil = Date.now() + 400; bringToFront(c); }
      return;
    }
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null;
    if (!d.on) return;
    root.classList.remove("is-dragging");
    swallowUntil = Date.now() + 400;   // اللمس يطلق النقرة متأخر: ما نبيها تفتح رابط
    var last = d.samples[d.samples.length - 1] || { x: 0, y: 0, t: 0 }, first = d.samples[0] || last;
    var dt = Math.max(1, last.t - first.t), vx = (last.x - first.x) / dt, vy = (last.y - first.y) / dt;
    if (Math.hypot(last.x, last.y) > Math.min(110, g.W * 0.3) || Math.hypot(vx, vy) > 0.6) {
      var ax = last.x + vx * 120, ay = last.y + vy * 120, L = Math.hypot(ax, ay) || 1, reach = Math.max(g.W, g.H) * 0.9;
      sendBack({ x: ax / L * reach, y: ay / L * reach, z: 0, r: (ax / L) * 14, s: 1 });
    } else snapBack();
  }

  // ── الميلان مع المؤشر والانفراج عند المرور (للماوس بس)
  function tick() {
    raf = 0;
    var done = true;
    ["spread", "px", "py"].forEach(function (k) {
      var d = aim[k] - view[k];
      if (Math.abs(d) > 0.002) { view[k] += d * 0.14; done = false; } else view[k] = aim[k];
    });
    if (!busy && !drag) order.forEach(place);
    if (!done) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }

  // ── أول ظهور: البطاقات تنفرد من ورا الأمامية (مرة وحدة)
  function intro() {
    if (busy) { setTimeout(intro, 300); return; }
    lock();
    view.fan = 1;
    var all = order.map(function (c, i) {
      var from = c.style.transform; place(c, i);
      return i ? anim(c, [from, c.style.transform], 1000, SPRING, 150 + i * 110) : Promise.resolve();
    });
    Promise.all(all).then(unlock);
  }

  var io = null, ro = null;
  function teardown() {
    live = false; queued = 0; clearTimeout(guard);
    if (raf) cancelAnimationFrame(raf);
    root.classList.remove("plans--stack", "is-dragging");
    ["tabindex", "aria-label", "aria-describedby", "role"].forEach(function (a) { root.removeAttribute(a); });
    root.style.width = root.style.height = "";
    cards.forEach(function (c) {
      c.getAnimations && c.getAnimations().forEach(function (a) { a.cancel(); });
      c.style.transform = c.style.zIndex = c.style.width = c.style.height = c.style.bottom = c.style.filter = c.style.pointerEvents = "";
      if (hasInert) c.inert = false; else { c.removeAttribute("aria-hidden"); c.querySelectorAll("a,button").forEach(function (f) { f.removeAttribute("tabindex"); }); }
    });
    if (io) io.disconnect();
    if (ro) ro.disconnect();
  }

  try {
    root.classList.add("plans--stack");
    root.setAttribute("tabindex", "0");
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", AR ? "الباقات: الأسهم أو Enter تعرض الباقة اللي بعدها" : "Plans: use the arrow keys or Enter to show the next plan");
    var willIntro = "IntersectionObserver" in window;
    if (willIntro) view.fan = 0;   // تبدأ مجموعة ورا الأمامية، وتنفرد أول ما يبان القسم
    measure();
    setInert();
    live = true;
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", function (e) {
      tap = null;
      if (drag && e.pointerId === drag.id) { var on = drag.on; drag = null; root.classList.remove("is-dragging"); if (on) snapBack(); }
    });
    root.addEventListener("click", function (e) { if (Date.now() < swallowUntil) { e.preventDefault(); e.stopPropagation(); } }, true);
    root.addEventListener("dragstart", function (e) { e.preventDefault(); });
    root.addEventListener("keydown", function (e) {
      if (e.target !== root) return;   // داخل البطاقة (زر أو رابط) الكيبورد يشتغل عادي
      if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Enter", " "].indexOf(e.key) < 0) return;
      e.preventDefault();
      sendBack();
    });
    if (fine) {
      root.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { aim.spread = 1.12; kick(); } });
      root.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { aim.spread = 1; aim.px = aim.py = 0; kick(); } });
      root.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse" || drag) return;
        var r = root.getBoundingClientRect();
        aim.px = Math.max(-1, Math.min(1, (e.clientX - r.left) / r.width * 2 - 1)) * 0.5;
        aim.py = Math.max(-1, Math.min(1, (e.clientY - r.top) / r.height * 2 - 1)) * 0.5;
        kick();
      });
    }
    var rz = 0, lastW = root.parentNode.clientWidth;
    ro = new ResizeObserver(function () {
      var w = root.parentNode.clientWidth;
      if (w === lastW) return; lastW = w;
      clearTimeout(rz); rz = setTimeout(remeasure, 120);
    });
    ro.observe(root.parentNode);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    if (willIntro) {
      io = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { io.disconnect(); io = null; setTimeout(intro, 200); }
      }, { threshold: 0.25 });
      io.observe(root);
    }
    if (reduce.addEventListener) reduce.addEventListener("change", function () { if (reduce.matches) teardown(); });
  } catch (err) {
    teardown();   // أي خطأ: ترجع الشبكة العادية
  }
})();
