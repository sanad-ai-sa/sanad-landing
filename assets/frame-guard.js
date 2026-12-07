// منع فتح لوحة المشتركين داخل إطار (clickjacking). GitHub Pages ما يسمح بهيدر X-Frame-Options ولا frame-ancestors،
// فالصفحة تبدأ مخفية (<style id="fg">) وما تظهر إلا إذا كانت هي النافذة الأعلى. لو داخل إطار: تطلع منه أو تبقى مخفية.
(function () {
  if (window.top === window.self) {
    var s = document.getElementById("fg");
    if (s) s.parentNode.removeChild(s);
  } else {
    try { window.top.location = window.self.location.href; } catch (e) { /* يبقى مخفي */ }
  }
})();
