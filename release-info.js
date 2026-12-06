(function () {
  var release = window.MASROUFATI_RELEASE || {
    version: '1.0.0+1',
    date: '2026-12-06'
  };
  if (release.version.indexOf('__') === 0) release.version = '1.0.0+1';
  if (release.date.indexOf('__') === 0) release.date = '2026-12-04';
  var date = new Date(release.date + 'T00:00:00Z');
  document.querySelectorAll('[data-release-version]').forEach(function (element) {
    element.textContent = release.version;
  });
  document.querySelectorAll('[data-release-date]').forEach(function (element) {
    if (!Number.isNaN(date.getTime())) element.dateTime = release.date;
    var ar = element.querySelector('[data-locale="ar"]');
    var en = element.querySelector('[data-locale="en"]');
    if (Number.isNaN(date.getTime())) return;
    if (ar) ar.textContent = new Intl.DateTimeFormat('ar', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
    if (en) en.textContent = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  });
})();
