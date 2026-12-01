/* Wumi Health — theme boot + cross-subdomain theme handoff cookie.
   Dark is the default (the design was built for it); light applies when
   explicitly chosen via the nav toggle or carried via wumi_site_theme cookie. */
(function () {
  function readCookie(name) {
    try {
      var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'));
      return m ? decodeURIComponent(m[1]) : null;
    } catch (e) { return null; }
  }

  function writeThemeCookie(theme) {
    var val = theme === 'light' ? 'light' : 'dark';
    try {
      var host = location.hostname || '';
      var isProdDomain = host === 'wumihealth.com' || host.endsWith('.wumihealth.com');
      var attrs = isProdDomain
        ? '; Domain=.wumihealth.com; Path=/; Max-Age=31536000; SameSite=Lax; Secure'
        : '; Path=/; Max-Age=31536000; SameSite=Lax';
      document.cookie = 'wumi_site_theme=' + val + attrs;
    } catch (e) {}
  }

  window.__wumiWriteThemeCookie = writeThemeCookie;

  var t = null;
  try { t = localStorage.getItem('wumi-theme'); } catch (e) {}
  if (t !== 'light' && t !== 'dark') {
    var c = readCookie('wumi_site_theme');
    if (c === 'light' || c === 'dark') t = c;
  }
  var active = t === 'light' ? 'light' : 'dark';
  if (active === 'light') document.documentElement.setAttribute('data-theme', 'light');
  writeThemeCookie(active);
})();
