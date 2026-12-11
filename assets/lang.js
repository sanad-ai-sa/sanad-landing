/* لغة الموقع (عادل 11-12-2026): أول زيارة للرئيسية إنجليزي دائمًا، بدون أي تحويل حسب لغة المتصفح.
   زر اللغة (a.lang-switch) يحفظ اختيار الزائر. واللي اختار العربي ورجع للرئيسية من برا الموقع (رابط أو كتب العنوان)
   تفتح له الرئيسية العربية ar.html. التنقل داخل الموقع ما يتحوّل أبدًا، فما فيه حلقة.
   ملف خارجي لأن CSP يمنع السكربتات المضمّنة، ويتحمّل في <head> قبل الرسم فما يبان وميض. */
(function () {
  var KEY = "sanad-lang";
  function get() { try { return window.localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { window.localStorage.setItem(KEY, v); } catch (e) { /* التخزين مقفول: الافتراضي إنجليزي */ } }

  var path = window.location.pathname;
  var isRoot = path === "/" || /\/index\.html$/.test(path);
  if (isRoot && get() === "ar") {
    var internal = false;
    try { internal = !!document.referrer && new URL(document.referrer).origin === window.location.origin; } catch (e) { internal = false; }
    if (!internal) {
      document.documentElement.style.visibility = "hidden";
      window.addEventListener("pageshow", function () { document.documentElement.style.visibility = ""; });
      window.location.replace("ar.html" + window.location.search + window.location.hash);
      return;
    }
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a.lang-switch") : null;
    if (!a) return;
    var l = a.getAttribute("hreflang");
    if (l === "ar" || l === "en") set(l);
    // نفس القسم في الصفحة المقابلة (الـ id نفسها في النسختين)
    var h = window.location.hash;
    if (h && /^#[A-Za-z][\w-]*$/.test(h)) a.setAttribute("href", a.getAttribute("href").split("#")[0] + h);
  }, true);
})();
