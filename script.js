(function () {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');

  function setMenu(open) {
    if (!burger || !menu) return;
    burger.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burger && menu) {
    burger.addEventListener('click', () => {
      setMenu(burger.getAttribute('aria-expanded') !== 'true');
    });
    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        burger.focus();
      }
    });
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  // Demo booking form (local only, no network or storage)
  const form = document.getElementById('bookingForm');
  const submitBtn = form?.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = false;
  const done = document.getElementById('bookingDone');
  const doneSummary = document.getElementById('doneSummary');
  const resetBtn = document.getElementById('bookingReset');

  const fCar = document.getElementById('fCar');
  const fIssue = document.getElementById('fIssue');
  const fPhone = document.getElementById('fPhone');
  const fTime = document.getElementById('fTime');

  function setError(name, msg) {
    const err = form?.querySelector(`.err[data-for="${name}"]`);
    const input = form?.querySelector(`[name="${name}"]`);
    if (err) err.textContent = msg;
    if (input) input.classList.toggle('is-invalid', Boolean(msg));
  }

  if (form && done) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!fCar?.value.trim()) {
        setError('car', 'Укажите марку и модель автомобиля');
        valid = false;
      } else {
        setError('car', '');
      }

      if (!fIssue?.value.trim()) {
        setError('issue', 'Опишите, что беспокоит или какая услуга нужна');
        valid = false;
      } else {
        setError('issue', '');
      }

      const digits = (fPhone?.value || '').replace(/\D/g, '');
      if (digits.length < 7) {
        setError('phone', 'Введите корректный номер телефона');
        valid = false;
      } else {
        setError('phone', '');
      }

      if (!valid) return;

      const timeText = fTime?.value.trim() ? `, время: ${fTime.value.trim()}` : '';
      if (doneSummary) {
        doneSummary.textContent = `Авто: ${fCar.value.trim()} (${fIssue.value.trim()}), телефон: ${fPhone.value.trim()}${timeText}.`;
      }

      form.hidden = true;
      done.hidden = false;
      done.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        setError('car', '');
        setError('phone', '');
        setError('issue', '');
        done.hidden = true;
        form.hidden = false;
        fCar?.focus();
      });
    }
  }
})();
