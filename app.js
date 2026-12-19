/* ==========================================================================
   RatePuffin — shared interactions and calculator logic
   Everything runs locally in the browser. No network requests are made.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function readNumber(input) {
    if (!input) return NaN;
    var raw = String(input.value).trim();
    if (raw === '') return NaN;
    var n = Number(raw);
    return isFinite(n) ? n : NaN;
  }

  function markInvalid(inputs, invalid) {
    inputs.forEach(function (el) {
      if (el) el.classList.toggle('is-invalid', invalid.indexOf(el) !== -1);
    });
  }

  function showError(box, message) {
    if (!box) return;
    box.textContent = message;
    box.hidden = false;
  }

  function hideError(box) {
    if (!box) return;
    box.hidden = true;
    box.textContent = '';
  }

  function statCard(label, value, negative) {
    return (
      '<div class="stat"><span class="stat-label">' + esc(label) +
      '</span><span class="stat-value' + (negative ? ' is-negative' : '') + '">' +
      esc(value) + '</span></div>'
    );
  }

  /* ------------------------------------------------------------------------
     Number formatting
     ------------------------------------------------------------------------ */

  var CURRENCY_LOCALES = {
    USD: 'en-US',
    EUR: 'de-DE',
    GBP: 'en-GB',
    CAD: 'en-CA',
    AUD: 'en-AU',
    INR: 'en-IN',
    SGD: 'en-SG'
  };

  function localeFor(currency) {
    return CURRENCY_LOCALES[currency] || 'en-US';
  }

  function formatMoney(value, currency, digits) {
    if (typeof value !== 'number' || !isFinite(value)) return '\u2014';
    var d = typeof digits === 'number' ? digits : 2;
    try {
      return new Intl.NumberFormat(localeFor(currency), {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: d,
        maximumFractionDigits: d
      }).format(value);
    } catch (e) {
      return currency + ' ' + value.toFixed(d);
    }
  }

  function formatPct(value, digits) {
    if (typeof value !== 'number' || !isFinite(value)) return '\u2014';
    var d = typeof digits === 'number' ? digits : 1;
    return value.toFixed(d) + '%';
  }

  function formatNumber(value, maxDigits) {
    if (typeof value !== 'number' || !isFinite(value)) return '\u2014';
    try {
      return new Intl.NumberFormat('en-US', {
        maximumFractionDigits: typeof maxDigits === 'number' ? maxDigits : 0
      }).format(value);
    } catch (e) {
      return String(value);
    }
  }

  function currencySymbol(currency) {
    try {
      var parts = new Intl.NumberFormat(localeFor(currency), {
        style: 'currency',
        currency: currency
      }).formatToParts(0);
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'currency') return parts[i].value;
      }
    } catch (e) {}
    return currency;
  }

  /* ------------------------------------------------------------------------
     Theme toggle
     ------------------------------------------------------------------------ */

  (function initTheme() {
    var root = document.documentElement;
    var button = document.querySelector('[data-theme-toggle]');
    if (!button) return;

    function current() {
      return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }

    function sync() {
      var dark = current() === 'dark';
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.setAttribute('title', dark ? 'Switch to light mode' : 'Switch to dark mode');
    }

    sync();

    button.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('rp-theme', next);
      } catch (e) {}
      sync();
    });
  })();

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */

  (function initNav() {
    var toggle = document.querySelector('[data-nav-toggle]');
    var nav = document.getElementById('site-nav');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      close();
    });
  })();

  /* ------------------------------------------------------------------------
     Clipboard
     ------------------------------------------------------------------------ */

  function copyToClipboard(text, done) {
    function fallback() {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.left = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (e) {
        ok = false;
      }
      done(ok);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(function () {
        done(true);
      }, fallback);
    } else {
      fallback();
    }
  }

  function flashCopyButton(button, statusEl, ok) {
    if (!button) return;
    var label = button.querySelector('[data-copy-label]') || button;
    if (!button._copyLabel) button._copyLabel = label.textContent;

    if (ok) {
      button.setAttribute('data-copied', 'true');
      label.textContent = 'Copied!';
      if (statusEl) statusEl.textContent = 'Results copied to your clipboard.';
    } else if (statusEl) {
      statusEl.textContent = 'Could not copy automatically \u2014 select the numbers and copy them manually.';
    }

    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(function () {
      button.removeAttribute('data-copied');
      label.textContent = button._copyLabel;
      if (statusEl) statusEl.textContent = '';
    }, 1800);
  }

  /* ------------------------------------------------------------------------
     Currency select groups
     ------------------------------------------------------------------------ */

  function bindCurrencyGroup(groupName, rootEl, onChange) {
    var scope = rootEl || document;
    var selects = Array.prototype.slice.call(
      scope.querySelectorAll('select[data-currency-group="' + groupName + '"]')
    );

    function apply(currency) {
      selects.forEach(function (sel) {
        if (sel.value !== currency) sel.value = currency;
      });
      Array.prototype.forEach.call(scope.querySelectorAll('[data-currency-symbol]'), function (el) {
        el.textContent = currencySymbol(currency);
      });
    }

    selects.forEach(function (sel) {
      sel.addEventListener('change', function () {
        apply(sel.value);
        if (typeof onChange === 'function') onChange(sel.value);
      });
    });

    apply(selects.length ? selects[0].value : 'USD');

    return {
      current: function () {
        return selects.length ? selects[0].value : 'USD';
      }
    };
  }

  /* ------------------------------------------------------------------------
     1. Hourly <-> Salary calculator
     ------------------------------------------------------------------------ */

  function initHourlyCalculator() {
    var form = document.querySelector('form[data-calc="hourly"]');
    if (!form) return;

    var basisInputs = Array.prototype.slice.call(form.querySelectorAll('input[name="h-basis"]'));
    var valueInput = $('h-value');
    var valueLabel = $('h-value-label');
    var valueHint = $('h-value-hint');
    var hoursInput = $('h-hours');
    var daysInput = $('h-days');
    var vacationInput = $('h-vacation');
    var holidaysInput = $('h-holidays');
    var unpaidInput = $('h-unpaid');
    var errorBox = $('h-error');
    var statsEl = $('h-stats');
    var primaryValueEl = $('h-primary-value');
    var copyBtn = $('h-copy');
    var copyStatus = $('h-copy-status');

    var currency = bindCurrencyGroup('hourly', form, function () {
      compute();
    });

    var lastBasis = getBasis();
    var lastResult = null;

    function getBasis() {
      for (var i = 0; i < basisInputs.length; i++) {
        if (basisInputs[i].checked) return basisInputs[i].value;
      }
      return 'hourly';
    }

    function updateLabels() {
      var isHourly = getBasis() === 'hourly';
      if (valueLabel) valueLabel.textContent = isHourly ? 'Hourly rate' : 'Annual salary';
      if (valueHint) {
        valueHint.textContent = isHourly
          ? 'Gross pay for one hour of work, before tax.'
          : 'Gross yearly salary, before tax and deductions.';
      }
      valueInput.setAttribute('step', isHourly ? '0.01' : '100');
    }

    function renderEmpty() {
      var isHourly = getBasis() === 'hourly';
      setText('h-primary-label', isHourly ? 'Annual salary' : 'Hourly rate');
      if (primaryValueEl) {
        primaryValueEl.textContent = '\u2014';
        primaryValueEl.classList.remove('is-negative');
      }
      setText('h-primary-sub', 'Fix the highlighted field to see your numbers.');
      if (statsEl) statsEl.innerHTML = '';
      setText('h-meta', '');
      if (copyBtn) copyBtn.disabled = true;
    }

    function buildCopyText(r) {
      var cur = r.currency;
      return [
        'RatePuffin \u2014 Hourly / Salary conversion',
        'Hourly: ' + formatMoney(r.hourly, cur),
        'Daily: ' + formatMoney(r.daily, cur),
        'Weekly: ' + formatMoney(r.weekly, cur),
        'Bi-weekly: ' + formatMoney(r.biweekly, cur),
        'Monthly: ' + formatMoney(r.monthly, cur),
        'Annual: ' + formatMoney(r.annual, cur),
        'Assumptions: ' + formatNumber(r.hoursPerWeek, 2) + ' h/week over ' + formatNumber(r.daysPerWeek, 0) +
          ' days/week; ' + formatNumber(r.vacation, 1) + ' vacation days + ' + formatNumber(r.holidays, 1) +
          ' public holidays (' + (r.unpaid ? 'unpaid' : 'paid') + '); ' + formatNumber(r.paidHoursPerYear, 1) +
          ' paid hours/year.'
      ].join('\n');
    }

    function render(r) {
      var cur = r.currency;
      var stats;

      if (r.basis === 'hourly') {
        setText('h-primary-label', 'Annual salary');
        if (primaryValueEl) {
          primaryValueEl.textContent = formatMoney(r.annual, cur);
          primaryValueEl.classList.remove('is-negative');
        }
        setText('h-primary-sub', formatMoney(r.monthly, cur) + ' a month \u00b7 ' + formatMoney(r.weekly, cur) + ' a week');
        stats = [
          ['Hourly', formatMoney(r.hourly, cur)],
          ['Daily', formatMoney(r.daily, cur)],
          ['Weekly', formatMoney(r.weekly, cur)],
          ['Bi-weekly', formatMoney(r.biweekly, cur)],
          ['Monthly', formatMoney(r.monthly, cur)]
        ];
      } else {
        setText('h-primary-label', 'Hourly rate');
        if (primaryValueEl) {
          primaryValueEl.textContent = formatMoney(r.hourly, cur) + ' / hr';
          primaryValueEl.classList.remove('is-negative');
        }
        setText('h-primary-sub', 'Across ' + formatNumber(r.paidHoursPerYear, 1) + ' paid hours a year');
        stats = [
          ['Daily', formatMoney(r.daily, cur)],
          ['Weekly', formatMoney(r.weekly, cur)],
          ['Bi-weekly', formatMoney(r.biweekly, cur)],
          ['Monthly', formatMoney(r.monthly, cur)],
          ['Annual', formatMoney(r.annual, cur)]
        ];
      }

      if (statsEl) {
        statsEl.innerHTML = stats.map(function (s) {
          return statCard(s[0], s[1], false);
        }).join('');
      }

      setText(
        'h-meta',
        formatNumber(r.paidHoursPerYear, 1) + ' paid hours per year \u00b7 ' +
          formatNumber(r.paidDays, 1) + ' paid days \u00b7 ' +
          formatNumber(r.workedDays, 1) + ' days actually worked (' +
          (r.unpaid ? 'vacation and holidays are unpaid' : 'vacation and holidays are paid') + ').'
      );

      if (copyBtn) copyBtn.disabled = false;
    }

    function compute() {
      var cur = currency.current();
      var basis = getBasis();
      var baseValue = readNumber(valueInput);
      var hoursPerWeek = readNumber(hoursInput);
      var daysPerWeek = readNumber(daysInput);
      var vacation = vacationInput.value.trim() === '' ? 0 : readNumber(vacationInput);
      var holidays = holidaysInput.value.trim() === '' ? 0 : readNumber(holidaysInput);
      var unpaid = unpaidInput.checked;

      var errors = [];
      var invalid = [];

      if (!(baseValue > 0)) {
        errors.push(basis === 'hourly' ? 'Enter an hourly rate greater than 0.' : 'Enter an annual salary greater than 0.');
        invalid.push(valueInput);
      }
      if (!(hoursPerWeek > 0) || hoursPerWeek > 168) {
        errors.push('Hours per week must be more than 0 and no more than 168.');
        invalid.push(hoursInput);
      }
      if (!(daysPerWeek >= 1) || daysPerWeek > 7) {
        errors.push('Days per week must be between 1 and 7.');
        invalid.push(daysInput);
      }
      if (!(vacation >= 0)) {
        errors.push('Vacation days cannot be negative.');
        invalid.push(vacationInput);
      }
      if (!(holidays >= 0)) {
        errors.push('Public holidays cannot be negative.');
        invalid.push(holidaysInput);
      }

      markInvalid([valueInput, hoursInput, daysInput, vacationInput, holidaysInput], invalid);

      var potentialDays = daysPerWeek * 52;
      var leaveDays = vacation + holidays;

      if (errors.length === 0 && leaveDays >= potentialDays) {
        errors.push(
          'Leave days must be fewer than your total working days in a year (' +
            formatNumber(potentialDays, 0) + ').'
        );
        markInvalid([vacationInput], [vacationInput]);
      }

      if (errors.length) {
        showError(errorBox, errors[0]);
        lastResult = null;
        renderEmpty();
        return;
      }

      var hoursPerDay = hoursPerWeek / daysPerWeek;
      var workedDays = potentialDays - leaveDays;
      var paidDays = unpaid ? workedDays : potentialDays;
      var paidHoursPerYear = paidDays * hoursPerDay;

      if (!(paidHoursPerYear > 0)) {
        showError(errorBox, 'These inputs leave no paid hours in the year.');
        lastResult = null;
        renderEmpty();
        return;
      }

      hideError(errorBox);

      var hourly;
      var annual;
      if (basis === 'hourly') {
        hourly = baseValue;
        annual = hourly * paidHoursPerYear;
      } else {
        annual = baseValue;
        hourly = annual / paidHoursPerYear;
      }

      var weekly = hourly * hoursPerWeek;
      var result = {
        currency: cur,
        basis: basis,
        hourly: hourly,
        daily: hourly * hoursPerDay,
        weekly: weekly,
        biweekly: weekly * 2,
        monthly: annual / 12,
        annual: annual,
        hoursPerWeek: hoursPerWeek,
        daysPerWeek: daysPerWeek,
        hoursPerDay: hoursPerDay,
        vacation: vacation,
        holidays: holidays,
        leaveDays: leaveDays,
        unpaid: unpaid,
        paidDays: paidDays,
        workedDays: workedDays,
        paidHoursPerYear: paidHoursPerYear
      };

      lastResult = result;
      render(result);
    }

    form.addEventListener('input', function (event) {
      if (event.target && event.target.name === 'h-basis') return;
      compute();
    });

    basisInputs.forEach(function (input) {
      input.addEventListener('change', function () {
        var newBasis = getBasis();
        if (newBasis === lastBasis) return;
        if (lastResult) {
          var converted = newBasis === 'annual' ? lastResult.annual : lastResult.hourly;
          valueInput.value = converted.toFixed(newBasis === 'annual' ? 2 : 4).replace(/\.?0+$/, '');
        }
        lastBasis = newBasis;
        updateLabels();
        compute();
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      compute();
    });

    form.addEventListener('reset', function () {
      window.setTimeout(function () {
        lastBasis = getBasis();
        updateLabels();
        compute();
      }, 0);
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastResult) return;
        copyToClipboard(buildCopyText(lastResult), function (ok) {
          flashCopyButton(copyBtn, copyStatus, ok);
        });
      });
    }

    updateLabels();
    compute();
  }

  /* ------------------------------------------------------------------------
     2. Freelance rate calculator
     ------------------------------------------------------------------------ */

  function initFreelanceCalculator() {
    var form = document.querySelector('form[data-calc="freelance"]');
    if (!form) return;

    var netInput = $('f-net');
    var taxInput = $('f-tax');
    var expensesInput = $('f-expenses');
    var bufferInput = $('f-buffer');
    var totalHoursInput = $('f-total-hours');
    var billablePctInput = $('f-billable-pct');
    var weeksInput = $('f-weeks');
    var projectInput = $('f-project-hours');
    var errorBox = $('f-error');
    var statsEl = $('f-stats');
    var breakdownEl = $('f-breakdown');
    var primaryValueEl = $('f-primary-value');
    var copyBtn = $('f-copy');
    var copyStatus = $('f-copy-status');

    var currency = bindCurrencyGroup('freelance', form, function () {
      compute();
    });

    var lastResult = null;

    function renderEmpty() {
      setText('f-primary-label', 'Recommended hourly rate');
      if (primaryValueEl) primaryValueEl.textContent = '\u2014';
      setText('f-primary-sub', 'Fix the highlighted field to see your rate.');
      if (statsEl) statsEl.innerHTML = '';
      if (breakdownEl) breakdownEl.innerHTML = '';
      setText('f-meta', '');
      if (copyBtn) copyBtn.disabled = true;
    }

    function buildCopyText(r) {
      var cur = r.currency;
      var lines = [
        'RatePuffin \u2014 Freelance rate',
        'Recommended hourly rate: ' + formatMoney(r.hourly, cur),
        'Day rate (8 h): ' + formatMoney(r.day, cur),
        'Billable week (' + formatNumber(r.billableHoursPerWeek, 1) + ' h): ' + formatMoney(r.week, cur)
      ];
      if (isFinite(r.project)) {
        lines.push('Typical project (' + formatNumber(r.projectHours, 1) + ' h): ' + formatMoney(r.project, cur));
      }
      lines.push(
        'Annual revenue target: ' + formatMoney(r.revenue, cur),
        'Monthly revenue target: ' + formatMoney(r.monthlyRevenue, cur),
        'Breakdown: take-home ' + formatMoney(r.net, cur) +
          ' + safety buffer (' + formatNumber(r.buffer, 1) + '%) ' + formatMoney(r.bufferAmount, cur) +
          ' + taxes (' + formatNumber(r.tax, 1) + '%) ' + formatMoney(r.taxAmount, cur) +
          ' + expenses ' + formatMoney(r.expenses, cur) + ' = ' + formatMoney(r.revenue, cur),
        'Assumptions: ' + formatNumber(r.billableHoursPerWeek, 1) + ' billable h/week (' +
          formatNumber(r.billablePct, 1) + '% of ' + formatNumber(r.totalHoursPerWeek, 1) + ' h) \u00d7 ' +
          formatNumber(r.weeks, 0) + ' weeks = ' + formatNumber(r.billableHoursPerYear, 0) + ' billable hours/year.'
      );
      return lines.join('\n');
    }

    function render(r) {
      var cur = r.currency;

      setText('f-primary-label', 'Recommended hourly rate');
      if (primaryValueEl) primaryValueEl.textContent = formatMoney(r.hourly, cur) + ' / hr';
      setText(
        'f-primary-sub',
        'Based on ' + formatNumber(r.billableHoursPerYear, 0) + ' billable hours a year (' +
          formatNumber(r.billableHoursPerWeek, 1) + ' h/week \u00d7 ' + formatNumber(r.weeks, 0) + ' weeks)'
      );

      var stats = [
        ['Day rate (8 billable h)', formatMoney(r.day, cur)],
        ['Billable week (' + formatNumber(r.billableHoursPerWeek, 1) + ' h)', formatMoney(r.week, cur)]
      ];
      if (isFinite(r.project)) {
        stats.push(['Typical project (' + formatNumber(r.projectHours, 1) + ' h)', formatMoney(r.project, cur)]);
      } else {
        stats.push(['Typical project', '\u2014']);
      }
      stats.push(
        ['Monthly revenue target', formatMoney(r.monthlyRevenue, cur)],
        ['Annual revenue target', formatMoney(r.revenue, cur)],
        ['Per hour at your desk', formatMoney(r.effectiveHourly, cur)]
      );

      if (statsEl) {
        statsEl.innerHTML = stats.map(function (s) {
          return statCard(s[0], s[1], false);
        }).join('');
      }

      if (breakdownEl) {
        breakdownEl.innerHTML = [
          '<li class="breakdown-row"><span class="bd-label">Take-home goal<small>What you want to keep after tax</small></span><strong>' +
            esc(formatMoney(r.net, cur)) + '</strong></li>',
          '<li class="breakdown-row"><span class="bd-label">Safety buffer (' + esc(formatNumber(r.buffer, 1)) +
            '%)<small>Covers slow months and price increases</small></span><strong>+ ' +
            esc(formatMoney(r.bufferAmount, cur)) + '</strong></li>',
          '<li class="breakdown-row"><span class="bd-label">Taxes (' + esc(formatNumber(r.tax, 1)) +
            '%)<small>Set aside before you count your income</small></span><strong>+ ' +
            esc(formatMoney(r.taxAmount, cur)) + '</strong></li>',
          '<li class="breakdown-row"><span class="bd-label">Business expenses<small>Software, insurance, equipment, fees</small></span><strong>+ ' +
            esc(formatMoney(r.expenses, cur)) + '</strong></li>',
          '<li class="breakdown-row breakdown-row--total"><span class="bd-label">Required annual revenue<small>Before tax and expenses are deducted</small></span><strong>' +
            esc(formatMoney(r.revenue, cur)) + '</strong></li>'
        ].join('');
      }

      setText(
        'f-meta',
        'You need to bill ' + formatNumber(r.billableHoursPerYear, 0) + ' hours a year. Spread across all ' +
          formatNumber(r.totalHoursPerYear, 0) + ' hours you work (including admin and sales), every hour at your desk must earn ' +
          formatMoney(r.effectiveHourly, cur) + ' for the plan to add up.'
      );

      if (copyBtn) copyBtn.disabled = false;
    }

    function compute() {
      var cur = currency.current();
      var net = readNumber(netInput);
      var tax = readNumber(taxInput);
      var expenses = expensesInput.value.trim() === '' ? 0 : readNumber(expensesInput);
      var buffer = bufferInput.value.trim() === '' ? 0 : readNumber(bufferInput);
      var totalHours = readNumber(totalHoursInput);
      var billablePct = readNumber(billablePctInput);
      var weeks = readNumber(weeksInput);
      var projectRaw = projectInput.value.trim();
      var projectHours = projectRaw === '' ? NaN : readNumber(projectInput);

      var errors = [];
      var invalid = [];

      if (!(net > 0)) {
        errors.push('Enter a yearly take-home goal greater than 0.');
        invalid.push(netInput);
      }
      if (!(tax >= 0) || tax >= 90) {
        errors.push('Tax rate must be between 0% and 89%.');
        invalid.push(taxInput);
      }
      if (!(expenses >= 0)) {
        errors.push('Business expenses cannot be negative.');
        invalid.push(expensesInput);
      }
      if (!(buffer >= 0) || buffer > 200) {
        errors.push('Safety buffer must be between 0% and 200%.');
        invalid.push(bufferInput);
      }
      if (!(totalHours > 0) || totalHours > 112) {
        errors.push('Working hours per week must be more than 0 and no more than 112.');
        invalid.push(totalHoursInput);
      }
      if (!(billablePct > 0) || billablePct > 100) {
        errors.push('Billable time must be between 1% and 100%.');
        invalid.push(billablePctInput);
      }
      if (!(weeks > 0) || weeks > 52) {
        errors.push('Weeks worked per year must be between 1 and 52.');
        invalid.push(weeksInput);
      }
      if (projectRaw !== '' && !(projectHours > 0)) {
        errors.push('Typical project length must be greater than 0 hours, or leave it blank.');
        invalid.push(projectInput);
      }

      markInvalid(
        [netInput, taxInput, expensesInput, bufferInput, totalHoursInput, billablePctInput, weeksInput, projectInput],
        invalid
      );

      if (errors.length) {
        showError(errorBox, errors[0]);
        lastResult = null;
        renderEmpty();
        return;
      }
      hideError(errorBox);

      var billableHoursPerWeek = totalHours * (billablePct / 100);
      var billableHoursPerYear = billableHoursPerWeek * weeks;
      var netWithBuffer = net * (1 + buffer / 100);
      var bufferAmount = netWithBuffer - net;
      var preTaxProfit = netWithBuffer / (1 - tax / 100);
      var taxAmount = preTaxProfit - netWithBuffer;
      var revenue = preTaxProfit + expenses;
      var hourly = revenue / billableHoursPerYear;
      var totalHoursPerYear = totalHours * weeks;

      var result = {
        currency: cur,
        net: net,
        tax: tax,
        expenses: expenses,
        buffer: buffer,
        bufferAmount: bufferAmount,
        taxAmount: taxAmount,
        preTaxProfit: preTaxProfit,
        revenue: revenue,
        hourly: hourly,
        day: hourly * 8,
        week: hourly * billableHoursPerWeek,
        projectHours: projectHours,
        project: isFinite(projectHours) ? hourly * projectHours : NaN,
        monthlyRevenue: revenue / 12,
        billableHoursPerWeek: billableHoursPerWeek,
        billableHoursPerYear: billableHoursPerYear,
        totalHoursPerWeek: totalHours,
        totalHoursPerYear: totalHoursPerYear,
        billablePct: billablePct,
        weeks: weeks,
        effectiveHourly: revenue / totalHoursPerYear
      };

      lastResult = result;
      render(result);
    }

    form.addEventListener('input', compute);
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      compute();
    });
    form.addEventListener('reset', function () {
      window.setTimeout(compute, 0);
    });

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (!lastResult) return;
        copyToClipboard(buildCopyText(lastResult), function (ok) {
          flashCopyButton(copyBtn, copyStatus, ok);
        });
      });
    }

    compute();
  }

  /* ------------------------------------------------------------------------
     3. Margin, markup & discount calculator
     ------------------------------------------------------------------------ */

  function initMarginPage() {
    var page = document.querySelector('[data-calc="margin-page"]');
    if (!page) return;

    /* ---- Panel A: margin & markup ---- */
    var costInput = $('m-cost');
    var priceInput = $('m-price');
    var feeInput = $('m-fee');
    var fixedInput = $('m-fixed');
    var errorA = $('m-error');
    var statsA = $('m-stats');
    var breakdownA = $('m-breakdown');
    var primaryA = $('m-primary-value');
    var primaryASub = $('m-primary-sub');
    var copyA = $('m-copy');
    var statusA = $('m-copy-status');
    var lastA = null;

    /* ---- Panel B: discount ---- */
    var origInput = $('d-price');
    var discInput = $('d-disc');
    var extraInput = $('d-extra');
    var taxInput = $('d-tax');
    var dCostInput = $('d-cost');
    var errorB = $('d-error');
    var statsB = $('d-stats');
    var primaryB = $('d-primary-value');
    var primaryBSub = $('d-primary-sub');
    var copyB = $('d-copy');
    var statusB = $('d-copy-status');
    var lastB = null;

    var currency = bindCurrencyGroup('margin', page, function () {
      computeA();
      computeB();
    });

    function renderEmptyA() {
      if (primaryA) {
        primaryA.textContent = '\u2014';
        primaryA.classList.remove('is-negative');
      }
      if (primaryASub) primaryASub.textContent = 'Fix the highlighted field to see your numbers.';
      if (statsA) statsA.innerHTML = '';
      if (breakdownA) breakdownA.innerHTML = '';
      setText('m-meta', '');
      if (copyA) copyA.disabled = true;
    }

    function renderEmptyB() {
      if (primaryB) primaryB.textContent = '\u2014';
      if (primaryBSub) primaryBSub.textContent = 'Fix the highlighted field to see your numbers.';
      if (statsB) statsB.innerHTML = '';
      setText('d-meta', '');
      if (copyB) copyB.disabled = true;
    }

    function buildCopyA(r) {
      var cur = r.currency;
      return [
        'RatePuffin \u2014 Margin & Markup',
        'Unit cost: ' + formatMoney(r.cost, cur),
        'Selling price: ' + formatMoney(r.price, cur),
        'Gross profit: ' + formatMoney(r.grossProfit, cur),
        'Gross margin: ' + formatPct(r.margin, 1),
        'Markup: ' + formatPct(r.markup, 1),
        'Fees (' + formatNumber(r.feePct, 2) + '% + ' + formatMoney(r.fixed, cur) + '): ' + formatMoney(r.feeAmount, cur),
        'Net profit per unit: ' + formatMoney(r.netProfit, cur),
        'Net margin after fees: ' + formatPct(r.netMargin, 1),
        'Break-even selling price: ' + formatMoney(r.breakEven, cur)
      ].join('\n');
    }

    function computeA() {
      var cur = currency.current();
      var cost = readNumber(costInput);
      var price = readNumber(priceInput);
      var feePct = feeInput.value.trim() === '' ? 0 : readNumber(feeInput);
      var fixed = fixedInput.value.trim() === '' ? 0 : readNumber(fixedInput);

      var errors = [];
      var invalid = [];

      if (!(cost > 0)) {
        errors.push('Enter a unit cost greater than 0.');
        invalid.push(costInput);
      }
      if (!(price > 0)) {
        errors.push('Enter a selling price greater than 0.');
        invalid.push(priceInput);
      }
      if (!(feePct >= 0) || feePct >= 100) {
        errors.push('Selling fee must be between 0% and 99%.');
        invalid.push(feeInput);
      }
      if (!(fixed >= 0)) {
        errors.push('Fixed fee per sale cannot be negative.');
        invalid.push(fixedInput);
      }

      markInvalid([costInput, priceInput, feeInput, fixedInput], invalid);

      if (errors.length) {
        showError(errorA, errors[0]);
        lastA = null;
        renderEmptyA();
        return;
      }
      hideError(errorA);

      var grossProfit = price - cost;
      var margin = (grossProfit / price) * 100;
      var markup = (grossProfit / cost) * 100;
      var feeAmount = price * (feePct / 100) + fixed;
      var netProfit = grossProfit - feeAmount;
      var netMargin = (netProfit / price) * 100;
      var breakEven = (cost + fixed) / (1 - feePct / 100);

      var r = {
        currency: cur,
        cost: cost,
        price: price,
        feePct: feePct,
        fixed: fixed,
        feeAmount: feeAmount,
        grossProfit: grossProfit,
        margin: margin,
        markup: markup,
        netProfit: netProfit,
        netMargin: netMargin,
        breakEven: breakEven
      };
      lastA = r;

      if (primaryA) {
        primaryA.textContent = formatPct(margin, 1);
        primaryA.classList.toggle('is-negative', margin < 0);
      }
      if (primaryASub) {
        primaryASub.textContent =
          formatMoney(grossProfit, cur) + ' gross profit per unit \u00b7 ' + formatPct(markup, 1) + ' markup';
      }

      if (statsA) {
        statsA.innerHTML = [
          statCard('Markup', formatPct(markup, 1), markup < 0),
          statCard('Net profit per unit', formatMoney(netProfit, cur), netProfit < 0),
          statCard('Net margin after fees', formatPct(netMargin, 1), netMargin < 0),
          statCard('Fees per sale', formatMoney(feeAmount, cur), false),
          statCard('Gross profit per unit', formatMoney(grossProfit, cur), grossProfit < 0),
          statCard('Break-even selling price', formatMoney(breakEven, cur), false)
        ].join('');
      }

      if (breakdownA) {
        breakdownA.innerHTML = [
          '<li class="breakdown-row"><span class="bd-label">Selling price<small>What the customer pays you</small></span><strong>' +
            esc(formatMoney(price, cur)) + '</strong></li>',
          '<li class="breakdown-row"><span class="bd-label">Unit cost<small>What the item or hour costs you</small></span><strong>\u2212 ' +
            esc(formatMoney(cost, cur)) + '</strong></li>',
          '<li class="breakdown-row"><span class="bd-label">Selling fees<small>' + esc(formatNumber(feePct, 2)) + '% of price + ' +
            esc(formatMoney(fixed, cur)) + ' fixed</small></span><strong>\u2212 ' + esc(formatMoney(feeAmount, cur)) + '</strong></li>',
          '<li class="breakdown-row breakdown-row--total"><span class="bd-label">Net profit per unit<small>' +
            esc(formatPct(netMargin, 1)) + ' net margin</small></span><strong>' + esc(formatMoney(netProfit, cur)) + '</strong></li>'
        ].join('');
      }

      setText(
        'm-meta',
        'Margin is measured against the selling price; markup is measured against the cost. ' +
          'At a ' + formatNumber(feePct, 2) + '% + ' + formatMoney(fixed, cur) +
          ' selling fee, you need to charge at least ' + formatMoney(breakEven, cur) +
          ' just to break even on this unit.'
      );

      if (copyA) copyA.disabled = false;
    }

    function buildCopyB(r) {
      var cur = r.currency;
      var lines = [
        'RatePuffin \u2014 Discount calculator',
        'Original price: ' + formatMoney(r.original, cur),
        'Discount: ' + formatNumber(r.discount, 2) + '% off' +
          (r.extra > 0 ? ' + extra ' + formatNumber(r.extra, 2) + '% stacked' : ''),
        'Price after first discount: ' + formatMoney(r.afterFirst, cur),
        'Final sale price: ' + formatMoney(r.finalPrice, cur),
        'You save: ' + formatMoney(r.saved, cur) + ' (' + formatPct(r.effectivePct, 1) + ')',
        'Sales tax (' + formatNumber(r.tax, 2) + '%): ' + formatMoney(r.taxAmount, cur),
        'Total with tax: ' + formatMoney(r.totalWithTax, cur)
      ];
      if (isFinite(r.cost)) {
        lines.push(
          'Profit per unit at sale price: ' + formatMoney(r.profit, cur),
          'Margin at sale price: ' + formatPct(r.marginAtSale, 1)
        );
      }
      return lines.join('\n');
    }

    function computeB() {
      var cur = currency.current();
      var original = readNumber(origInput);
      var discount = readNumber(discInput);
      var extra = extraInput.value.trim() === '' ? 0 : readNumber(extraInput);
      var tax = taxInput.value.trim() === '' ? 0 : readNumber(taxInput);
      var costRaw = dCostInput.value.trim();
      var cost = costRaw === '' ? NaN : readNumber(dCostInput);

      var errors = [];
      var invalid = [];

      if (!(original > 0)) {
        errors.push('Enter an original price greater than 0.');
        invalid.push(origInput);
      }
      if (!(discount >= 0) || discount > 100) {
        errors.push('Discount must be between 0% and 100%.');
        invalid.push(discInput);
      }
      if (!(extra >= 0) || extra > 100) {
        errors.push('Extra discount must be between 0% and 100%.');
        invalid.push(extraInput);
      }
      if (!(tax >= 0) || tax > 100) {
        errors.push('Sales tax must be between 0% and 100%.');
        invalid.push(taxInput);
      }
      if (costRaw !== '' && !(cost >= 0)) {
        errors.push('Unit cost must be 0 or more, or leave it blank.');
        invalid.push(dCostInput);
      }

      markInvalid([origInput, discInput, extraInput, taxInput, dCostInput], invalid);

      if (errors.length) {
        showError(errorB, errors[0]);
        lastB = null;
        renderEmptyB();
        return;
      }
      hideError(errorB);

      var afterFirst = original * (1 - discount / 100);
      var finalPrice = afterFirst * (1 - extra / 100);
      var saved = original - finalPrice;
      var effectivePct = original > 0 ? (saved / original) * 100 : NaN;
      var taxAmount = finalPrice * (tax / 100);
      var totalWithTax = finalPrice + taxAmount;
      var costKnown = costRaw !== '' && isFinite(cost);
      var profit = costKnown ? finalPrice - cost : NaN;
      var marginAtSale = costKnown && finalPrice > 0 ? (profit / finalPrice) * 100 : NaN;

      var r = {
        currency: cur,
        original: original,
        discount: discount,
        extra: extra,
        tax: tax,
        cost: costKnown ? cost : NaN,
        afterFirst: afterFirst,
        finalPrice: finalPrice,
        saved: saved,
        effectivePct: effectivePct,
        taxAmount: taxAmount,
        totalWithTax: totalWithTax,
        profit: profit,
        marginAtSale: marginAtSale
      };
      lastB = r;

      if (primaryB) primaryB.textContent = formatMoney(finalPrice, cur);
      if (primaryBSub) {
        primaryBSub.textContent =
          'You save ' + formatMoney(saved, cur) + ' (' + formatPct(effectivePct, 1) + ' off the original price)';
      }

      if (statsB) {
        statsB.innerHTML = [
          statCard('Price after first discount', formatMoney(afterFirst, cur), false),
          statCard('Total saved', formatMoney(saved, cur) + ' (' + formatPct(effectivePct, 1) + ')', false),
          statCard('Sales tax (' + formatNumber(tax, 2) + '%)', formatMoney(taxAmount, cur), false),
          statCard('Total with tax', formatMoney(totalWithTax, cur), false),
          statCard('Profit per unit at sale price', costKnown ? formatMoney(profit, cur) : '\u2014', costKnown && profit < 0),
          statCard('Margin at sale price', costKnown ? formatPct(marginAtSale, 1) : '\u2014', costKnown && marginAtSale < 0)
        ].join('');
      }

      setText(
        'd-meta',
        costKnown
          ? 'At ' + formatMoney(finalPrice, cur) + ', a unit cost of ' + formatMoney(cost, cur) + ' leaves ' +
              formatMoney(profit, cur) + ' profit \u2014 a ' + formatPct(marginAtSale, 1) + ' margin.'
          : 'Enter a unit cost (optional) to check how much margin you keep at the sale price.'
      );

      if (copyB) copyB.disabled = false;
    }

    var formA = $('m-form');
    var formB = $('d-form');

    if (formA) {
      formA.addEventListener('input', computeA);
      formA.addEventListener('submit', function (event) {
        event.preventDefault();
        computeA();
      });
      formA.addEventListener('reset', function () {
        window.setTimeout(computeA, 0);
      });
    }

    if (formB) {
      formB.addEventListener('input', computeB);
      formB.addEventListener('submit', function (event) {
        event.preventDefault();
        computeB();
      });
      formB.addEventListener('reset', function () {
        window.setTimeout(computeB, 0);
      });
    }

    if (copyA) {
      copyA.addEventListener('click', function () {
        if (!lastA) return;
        copyToClipboard(buildCopyA(lastA), function (ok) {
          flashCopyButton(copyA, statusA, ok);
        });
      });
    }

    if (copyB) {
      copyB.addEventListener('click', function () {
        if (!lastB) return;
        copyToClipboard(buildCopyB(lastB), function (ok) {
          flashCopyButton(copyB, statusB, ok);
        });
      });
    }

    computeA();
    computeB();
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    initHourlyCalculator();
    initFreelanceCalculator();
    initMarginPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
