(() => {
  // صفحة حذف البيانات: النموذج يرسل لـ ig.maladel.com، والرمز يرجع، ومتابعة الحالة. ?code= من ميتا يعرض الحالة على طول
  const form = document.getElementById("del-form");
  if (!form) return;
  const api = form.dataset.api, ar = form.dataset.lang === "ar";
  const box = document.getElementById("del-result");
  const T = ar ? {
    sent: (c) => `وصلنا طلبك ✅ رمز المتابعة: <code dir="ltr">${c}</code> احتفظ فيه.`,
    need: "اكتب اسم المستخدم في انستقرام (حروف إنجليزية وأرقام ونقطة وشرطة سفلية) ووسيلة تواصل.",
    fail: "ما قدرنا نستقبل الطلب الحين. جرّب بعد شوي، أو راسلنا على adel@maladel.com.",
    many: "طلبات كثيرة من نفس الجهاز. جرّب بعد ساعة.",
    st: { received: "استلمنا الطلب، وقيد المراجعة.", in_progress: "قيد التنفيذ.", done: "تم حذف البيانات." },
    nf: "ما لقينا طلب بهالرمز.", status: (c, s) => `حالة الطلب <code dir="ltr">${c}</code>: ${s}`
  } : {
    sent: (c) => `We received your request ✅ Confirmation code: <code>${c}</code> Please keep it.`,
    need: "Enter your Instagram username (letters, numbers, dots, underscores) and a way to reach you.",
    fail: "We couldn't receive your request right now. Please try again later, or email adel@maladel.com.",
    many: "Too many requests from this device. Please try again in an hour.",
    st: { received: "Received and under review.", in_progress: "In progress.", done: "Your data has been deleted." },
    nf: "No request found with this code.", status: (c, s) => `Status of <code>${c}</code>: ${s}`
  };
  const show = (h) => { box.innerHTML = h; box.hidden = false; box.scrollIntoView({ behavior: "smooth", block: "center" }); };
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const handle = form.handle.value.trim().replace(/^@/, ""), contact = form.contact.value.trim();
    if (!/^[A-Za-z0-9._]{1,30}$/.test(handle) || !contact) return show(T.need);
    const btn = form.querySelector("button"); btn.disabled = true;
    try {
      const r = await fetch(api + "/deletion-request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ handle, contact, details: form.details.value.trim() }) });
      if (r.status === 429) return show(T.many);
      const j = await r.json();
      if (!r.ok || !j.code) return show(T.fail);
      form.reset(); document.getElementById("code").value = j.code; show(T.sent(j.code));
    } catch { show(T.fail); } finally { btn.disabled = false; }
  });
  async function check(code) {
    code = String(code || "").trim().toUpperCase();
    if (!/^DEL-[0-9A-F]{10}$/.test(code)) return show(T.nf);
    try {
      const r = await fetch(api + "/deletion-status?code=" + encodeURIComponent(code));
      if (r.status === 404) return show(T.nf);
      const j = await r.json();
      show(T.status(code, T.st[j.status] || j.status));
    } catch { show(T.fail); }
  }
  document.getElementById("check").addEventListener("click", () => check(document.getElementById("code").value));
  const q = new URLSearchParams(location.search).get("code");
  if (q) { document.getElementById("code").value = q; check(q); }
})();
