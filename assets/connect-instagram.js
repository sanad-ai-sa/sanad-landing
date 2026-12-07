(() => {
  // صفحة ربط انستقرام: ?status= من ig.maladel.com/oauth/callback، و?ref= (رمز حساب المشترك SND-…) يمشي مع الزر
  const btn = document.getElementById("ig-connect");
  if (!btn) return;
  const ar = document.documentElement.lang === "ar";
  const q = new URLSearchParams(location.search);
  const ref = String(q.get("ref") || "").toUpperCase();
  if (/^SND-[A-Z0-9]{1,6}$/.test(ref)) { const u = new URL(btn.href); u.searchParams.set("ref", ref); btn.href = u.toString(); }
  const st = q.get("status");
  if (!st) return;
  const M = ar ? {
    partial: "ما وافقت على الصلاحيتين كلهم. سند يحتاج الاثنين عشان يقرأ رسائلك ويرد عليها. اضغط «اربط حسابك» مرة ثانية ووافق على الاثنين.",
    denied: "ما تم الربط لأنك ما وافقت في صفحة ميتا. تقدر تحاول مرة ثانية متى ما بغيت.",
    noaccount: "ما اخترت حساب انستقرام في صفحة ميتا. اضغط «اربط حسابك» مرة ثانية واختر حسابك الاحترافي.",
    expired: "انتهت مهلة الربط. اضغط «اربط حسابك» مرة ثانية.",
    error: "ما قدرنا نكمل الربط الحين. جرّب مرة ثانية بعد شوي، أو كلّمنا في الواتساب.",
    unavailable: "الربط قيد التجهيز. جرّب بعد شوي، أو كلّمنا في الواتساب.",
    busy: "محاولات كثيرة. جرّب بعد ساعة."
  } : {
    partial: "You did not approve both permissions. Sanad needs both to read and reply to your messages. Click “Connect your account” again and approve both.",
    denied: "The account was not connected because the request was declined on Meta's page. You can try again any time.",
    noaccount: "No Instagram account was selected on Meta's page. Click “Connect your account” again and choose your professional account.",
    expired: "The connection request expired. Click “Connect your account” again.",
    error: "We couldn't complete the connection right now. Please try again shortly, or contact us on WhatsApp.",
    unavailable: "Connecting is being set up. Please try again shortly, or contact us on WhatsApp.",
    busy: "Too many attempts. Please try again in an hour."
  };
  const user = String(q.get("u") || "");
  if (st === "ok") {
    document.getElementById("ig-view-start").hidden = true;
    document.getElementById("ig-user").textContent = user.split(/,\s*/).filter(x => /^[A-Za-z0-9._]{1,30}$/.test(x)).slice(0, 5).map(x => "@" + x).join("  ");
    document.getElementById("ig-view-ok").hidden = false;
    return;
  }
  const box = document.getElementById("ig-view-msg");
  box.textContent = M[st] || M.error;
  box.hidden = false;
})();
