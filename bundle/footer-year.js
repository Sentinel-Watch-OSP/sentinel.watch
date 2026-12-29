/* Set the footer copyright year to the current year. No external calls. */
(function () {
  'use strict';
  var year = String(new Date().getFullYear());
  var years = document.querySelectorAll('[data-copyright-year]');
  for (var i = 0; i < years.length; i++) {
    years[i].textContent = year;
  }
})();
