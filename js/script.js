/**
 * Hash-based page routing and transition loading indicator.
 */
(function () {
  const pages = document.querySelectorAll('.pg');
  const fallbackPage = document.getElementById('v-beranda');
  const loader = document.getElementById('muat');
  let loaderTimer;

  function route() {
    const id = (location.hash || '#beranda').slice(1);
    let matched = false;

    pages.forEach((page) => {
      const isActive = page.id === 'v-' + id;
      page.hidden = !isActive;
      if (isActive) matched = true;
    });

    if (!matched && fallbackPage) {
      fallbackPage.hidden = false;
    }

    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', () => {
    route();
    if (!loader) return;
    loader.hidden = false;
    clearTimeout(loaderTimer);
    loaderTimer = setTimeout(() => {
      loader.hidden = true;
    }, 800);
  });

  route();
})();

/**
 * Order level sheet modal, favorite toggles, toast notifications, and app links.
 */
(function () {
  const LEVEL_NAMES = ['Santai', 'Lumayan', 'Pedas', 'Sakti', 'Ampun'];
  const toastEl = document.getElementById('toast');
  const sheet = document.getElementById('sheet');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  let currentOrder = { name: '', lv: 3 };

  function renderSheet() {
    if (!sheet) return;
    sheet.querySelector('h3').textContent = currentOrder.name;
    sheet.querySelectorAll('.lvls button').forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', idx + 1 === currentOrder.lv);
    });
    sheet.querySelector('.note').textContent =
      'Tulis di catatan: Level ' + currentOrder.lv + ' · ' + LEVEL_NAMES[currentOrder.lv - 1];
  }

  if (sheet) {
    sheet.querySelectorAll('.lvls button').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        currentOrder.lv = idx + 1;
        renderSheet();
      });
    });

    sheet.addEventListener('click', (e) => {
      if (e.target === sheet || e.target.classList.contains('x')) {
        sheet.hidden = true;
      }
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') sheet.hidden = true;
    });

    sheet.querySelectorAll('.apps a').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        sheet.hidden = true;
        showToast('Membuka ' + link.textContent + '… (simulasi prototype)');
      });
    });
  }

  // Parse menu card metadata, order triggers, and favorite heart toggles
  document.querySelectorAll('article').forEach((card) => {
    const heading = card.querySelector('h3');
    if (!heading) return;

    const lvMatch = card.textContent.match(/Level (\d)/);
    card.dataset.lv = lvMatch ? lvMatch[1] : '';

    const title = heading.textContent;
    card.dataset.cat = /^Mie/.test(title)
      ? 'Mie'
      : /^Nasi/.test(title)
        ? 'Nasi'
        : /^Tahu/.test(title)
          ? 'Snack'
          : /^Es /.test(title)
            ? 'Minuman'
            : 'Geprek';

    card.dataset.price = (card.textContent.match(/Rp (\d+)\.000/) || [])[1] || '';

    if (card.dataset.cat !== 'Minuman' && sheet) {
      card.querySelectorAll('a[href="#cara-pesan"]').forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          currentOrder = { name: title, lv: +card.dataset.lv || 3 };
          renderSheet();
          sheet.hidden = false;
          const activeBtn = sheet.querySelector('button[aria-pressed="true"]');
          if (activeBtn) activeBtn.focus();
        });
      });
    }

    const fav = [...card.querySelectorAll('span')].find((s) => s.style.width === '34px');
    if (fav) {
      fav.classList.add('fav');
      fav.style.cursor = 'pointer';
      fav.addEventListener('click', () => {
        fav.classList.toggle('fav-on');
        showToast(
          fav.classList.contains('fav-on')
            ? title + ' disimpan ke favorit'
            : 'Dihapus dari favorit'
        );
      });
    }
  });

  // External delivery app links outside the order modal
  document.querySelectorAll('a').forEach((link) => {
    const text = link.textContent.trim();
    const isAppLink = /^(ShopeeFood|GrabFood|GoFood|WhatsApp|Pesan via WhatsApp)/.test(text);
    if (isAppLink && !link.closest('#sheet') && link.getAttribute('href') !== '#cara-pesan') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        showToast('Membuka ' + text.split(/\s{2,}|Buka/)[0].trim() + '… (simulasi prototype)');
      });
    }
  });
})();

/**
 * Menu page filtering, collapsible filter drawer, and card stagger delays.
 */
(function () {
  const menu = document.getElementById('v-menu');
  if (!menu) return;

  const aside = menu.querySelector('aside');
  if (aside) {
    const options = [...aside.querySelectorAll('span')].filter(
      (s) => s.firstElementChild && s.firstElementChild.style.width === '18px'
    );
    const countEl = [...menu.querySelectorAll('span')].find((s) =>
      /^Menampilkan/.test(s.textContent)
    );

    function applyFilter() {
      const selected = options
        .filter((o) => o.hasAttribute('data-on'))
        .map((o) => o.dataset.opt);
      const categories = selected.filter((t) => !/\d|Rp/.test(t));
      const levels = selected.filter((t) => /^\d/.test(t)).map((t) => t[0]);
      const priceRanges = selected.filter((t) => /Rp/.test(t));
      let visibleCount = 0;

      menu.querySelectorAll('article').forEach((card) => {
        const matchCat = !categories.length || categories.includes(card.dataset.cat);
        const matchLv = !levels.length || levels.includes(card.dataset.lv);
        const price = +card.dataset.price;
        const matchPrice =
          !priceRanges.length ||
          priceRanges.some((range) =>
            /bawah/.test(range)
              ? price < 10
              : /atas/.test(range)
                ? price > 18
                : price >= 10 && price <= 18
          );

        const visible = matchCat && matchLv && matchPrice;
        card.style.display = visible ? '' : 'none';
        if (visible) visibleCount += 1;
      });

      if (countEl) {
        countEl.innerHTML = visibleCount
          ? 'Menampilkan <b style="color:#1F1514">' + visibleCount + '</b> menu'
          : 'Belum ada menu yang cocok. Coba hapus beberapa filter.';
      }
    }

    options.forEach((opt) => {
      opt.dataset.opt = opt.textContent.trim();
      opt.setAttribute('role', 'checkbox');
      opt.tabIndex = 0;

      const toggleOption = () => {
        opt.toggleAttribute('data-on');
        opt.setAttribute('aria-checked', opt.hasAttribute('data-on'));
        applyFilter();
      };

      opt.addEventListener('click', toggleOption);
      opt.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          toggleOption();
        }
      });
    });

    const resetBtn = [...aside.querySelectorAll('span')].find(
      (s) => s.textContent.trim() === 'Reset'
    );
    if (resetBtn) {
      resetBtn.style.cursor = 'pointer';
      resetBtn.addEventListener('click', () => {
        options.forEach((opt) => {
          opt.removeAttribute('data-on');
          opt.setAttribute('aria-checked', 'false');
        });
        applyFilter();
      });
    }

    // Collapsible filter drawer toggle & active filter badge
    const heading = aside.querySelector('h3');
    if (heading) {
      heading.innerHTML =
        '<button type="button" class="tbl-filter" aria-expanded="false">Filter<b hidden></b>' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 9l6 6 6-6"/></svg></button>';

      const toggleBtn = heading.firstChild;
      const badge = toggleBtn.querySelector('b');
      aside.classList.add('tutup');
      let drawerAnim;

      toggleBtn.addEventListener('click', () => {
        const shouldOpen = toggleBtn.getAttribute('aria-expanded') !== 'true';
        const fromHeight = aside.offsetHeight;
        if (drawerAnim) drawerAnim.cancel();

        toggleBtn.setAttribute('aria-expanded', shouldOpen);
        aside.classList.toggle('tutup', !shouldOpen);
        const toHeight = aside.offsetHeight;

        if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
        if (!shouldOpen) aside.classList.remove('tutup');

        drawerAnim = aside.animate(
          { height: [fromHeight + 'px', toHeight + 'px'] },
          { duration: 400, easing: 'cubic-bezier(.4,0,.2,1)' }
        );
        drawerAnim.onfinish = () => {
          if (!shouldOpen) aside.classList.add('tutup');
        };
      });

      const updateBadge = () => {
        const activeCount = aside.querySelectorAll('[data-opt][aria-checked="true"]').length;
        badge.textContent = activeCount;
        badge.hidden = !activeCount;
      };

      new MutationObserver(updateBadge).observe(aside, {
        subtree: true,
        attributes: true,
        attributeFilter: ['aria-checked']
      });
      updateBadge();
    }
  }

  // Menu card entrance stagger
  menu.querySelectorAll('article').forEach((card, index) => {
    card.style.setProperty('--i', index);
  });
})();

/**
 * Interactive hero spice level picker, pointer parallax, level cards, and scroll reveals.
 */
(function () {
  const hero = document.querySelector('[data-dc-tpl="35"]');
  if (!hero) return;

  const NAMES = ['Santai', 'Lumayan', 'Pedas', 'Sakti', 'Ampun'];
  const WORDS = ['Santai.', 'Lumayan.', 'Pedas.', 'Nendang.', 'Ampun.'];
  const DESCRIPTIONS = [
    'Cabai hijau, aman untuk pemula.',
    'Mulai terasa, masih ramah.',
    'Keringat mulai keluar.',
    'Hanya untuk yang berani.',
    'Siapkan segelas air dingin.'
  ];
  const GLOW_COLORS = ['#6B4A1C', '#8E4A16', '#B33D18', '#C42A1A', '#E4190E'];
  const MODEL_IMAGES = [
    'assets/images/hero-geprek.webp',
    'assets/images/hero-geprek.webp',
    'assets/images/model-level3.webp',
    'assets/images/model-level4.webp',
    'assets/images/model-level5.webp'
  ];

  const h1 = hero.querySelector('h1');
  const small = h1.children[0];
  const big = h1.children[1];
  const top = h1.parentElement;
  const photo = hero.querySelector('[data-dc-tpl="68"]');
  const photoImg = photo.querySelector('img');
  const chipLevel = hero.querySelector('[data-dc-tpl="70"]');
  const chipGaransi = hero.querySelector('[data-dc-tpl="77"]');
  const low = photo.nextElementSibling;
  const badge = top.firstElementChild;

  badge.classList.add('h-badge');
  small.classList.add('h-small');
  big.classList.add('h-big');
  photo.classList.add('h-photo');
  chipLevel.classList.add('h-chip');
  chipGaransi.classList.add('h-chip', 'h-chip2');
  low.classList.add('h-low');

  const glow = document.createElement('div');
  glow.className = 'h-glow';
  hero.insertBefore(glow, hero.firstChild);

  // Spice level picker
  const picker = document.createElement('div');
  picker.className = 'lvpick';
  picker.innerHTML =
    '<div class="row" role="group" aria-label="Pilih level pedas"><span class="lab">Level pedas</span>' +
    [1, 2, 3, 4, 5]
      .map(
        (n) =>
          '<button class="lvb" data-n="' +
          n +
          '" aria-pressed="false" aria-label="Level ' +
          n +
          ' ' +
          NAMES[n - 1] +
          '">' +
          n +
          '</button>'
      )
      .join('') +
    '</div><div class="lvdesc" aria-live="polite"></div>';

  low.insertBefore(picker, low.querySelector('p'));

  const bars = [...chipLevel.querySelectorAll('[data-dc-tpl="71"] > span')];
  const chipText = chipLevel.firstChild;
  const descEl = picker.querySelector('.lvdesc');
  let activeLevel = 0;

  [...new Set(MODEL_IMAGES)].forEach((src) => {
    const preload = new Image();
    preload.src = src;
  });

  function setLevel(level, isInitial) {
    if (level === activeLevel) return;
    activeLevel = level;

    picker.querySelectorAll('.lvb').forEach((btn) => {
      btn.setAttribute('aria-pressed', +btn.dataset.n === level);
    });

    big.textContent = WORDS[level - 1];
    big.classList.remove('swap', 'l5');
    if (!isInitial) {
      void big.offsetWidth;
      big.classList.add('swap');
      if (level === 5) big.classList.add('l5');
    }

    if (photoImg) {
      const nextSrc = MODEL_IMAGES[level - 1] || 'assets/images/hero-geprek.webp';
      if (photoImg.getAttribute('src') !== nextSrc) {
        photoImg.src = nextSrc;
      }
      photoImg.alt =
        'Model ekspresi level ' + level + ' · ' + NAMES[level - 1] + ' menikmati ayam geprek Lombok Sakti';
    }

    hero.style.setProperty('--glow', GLOW_COLORS[level - 1]);
    glow.style.opacity = 0.55 + level * 0.07;
    chipText.nodeValue = 'Level ' + level + ' · ' + NAMES[level - 1];

    bars.forEach((bar, i) => {
      bar.style.transition = 'background .3s ' + i * 60 + 'ms';
      bar.style.background = i < level ? 'rgb(211, 32, 26)' : 'rgb(240, 221, 213)';
    });

    descEl.innerHTML =
      '<b>Level ' + level + ' · ' + NAMES[level - 1] + '</b> — ' + DESCRIPTIONS[level - 1];
  }

  picker.addEventListener('click', (e) => {
    const btn = e.target.closest('.lvb');
    if (btn) setLevel(+btn.dataset.n);
  });
  setLevel(4, true);

  // Pointer parallax
  if (window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', (((e.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
      hero.style.setProperty('--my', (((e.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--mx', 0);
      hero.style.setProperty('--my', 0);
    });
  }

  const heroSection = hero.closest('section');

  // Level cards below hero -> update hero level and scroll up
  const levelSection = [...document.querySelectorAll('#v-beranda section')].find((s) =>
    /Pilih level pedasmu/.test(s.textContent)
  );
  if (levelSection) {
    const countMatches = (text) => NAMES.filter((name) => text.includes(name)).length;
    [...levelSection.querySelectorAll('div')]
      .filter(
        (d) =>
          /^[1-5]/.test(d.textContent.trim()) &&
          countMatches(d.textContent) === 1 &&
          d.parentElement &&
          countMatches(d.parentElement.textContent) >= 4
      )
      .forEach((card) => {
        const level = +card.textContent.trim()[0];
        card.setAttribute('data-card', '');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'Coba level ' + level + ' ' + NAMES[level - 1] + ' di atas');

        const activate = () => {
          setLevel(level);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        card.addEventListener('click', activate);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });
  }

  // Scroll reveal observer for home sections
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  function markReveal(el, delay) {
    el.classList.add('rv');
    el.style.setProperty('--d', delay + 's');
    io.observe(el);
  }

  document.querySelectorAll('#v-beranda > #dc-root section, #v-beranda section').forEach((sec) => {
    if (sec === heroSection) return;
    const container = sec.firstElementChild;
    if (!container) return;

    [...container.children].forEach((child, i) => {
      if (
        i > 0 &&
        child.children.length >= 2 &&
        window.getComputedStyle(child).display.match(/grid|flex/)
      ) {
        markReveal(child, 0);
        [...child.children].forEach((item, j) => {
          item.classList.add('rv');
          item.style.setProperty('--d', j * 0.09 + 's');
          io.observe(item);
        });
        child.classList.remove('rv');
      } else {
        markReveal(child, i * 0.05);
      }
    });
  });
})();

/**
 * Sticky floating oval navigation header on scroll & mobile icon-only nav links.
 */
(function () {
  const NAV_ICONS = {
    '#beranda':
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    '#menu':
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M15 3v18M15 3c3 0 4 3 4 6s-1 4-4 4"/></svg>',
    '#tentang':
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    '#cara-pesan':
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>'
  };

  document.querySelectorAll('header nav a').forEach((link) => {
    const href = link.getAttribute('href');
    const icon = NAV_ICONS[href];
    if (!icon || link.querySelector('.nav-ico')) return;

    const label = link.textContent.trim();
    link.setAttribute('aria-label', label);
    link.setAttribute('title', label);
    link.innerHTML =
      '<span class="nav-ico" aria-hidden="true">' +
      icon +
      '</span><span class="nav-label">' +
      label +
      '</span>';
  });

  function setOvalState(header, isOval) {
    const els = [header, ...header.children];
    els.forEach((el) => el.style.setProperty('transition', 'none', 'important'));

    const wasOval = header.classList.contains('oval');
    const prevMarginBottom = header.style.marginBottom;

    header.style.removeProperty('margin-bottom');
    header.classList.remove('oval');
    const fullHeight = header.offsetHeight;

    header.classList.add('oval');
    const ovalHeight = header.offsetHeight;

    header.classList.toggle('oval', wasOval);
    if (prevMarginBottom) {
      header.style.setProperty('margin-bottom', prevMarginBottom, 'important');
    }
    header.offsetHeight;

    els.forEach((el) => el.style.removeProperty('transition'));
    header.offsetHeight;

    header.classList.toggle('oval', isOval);
    header.style.setProperty(
      'margin-bottom',
      (isOval ? Math.max(0, fullHeight - ovalHeight) : 0) + 'px',
      'important'
    );
  }

  let scheduled = false;

  function updateHeaders() {
    scheduled = false;
    const isMobile = window.innerWidth <= 768;
    document.querySelectorAll('header').forEach((header) => {
      if (isMobile) {
        header.classList.remove('oval');
        header.style.removeProperty('margin-bottom');
        return;
      }
      if (!header.offsetHeight) return;
      const isOval = header.classList.contains('oval');
      if (!isOval && window.scrollY > 80) {
        setOvalState(header, true);
      } else if (isOval && window.scrollY < 30) {
        setOvalState(header, false);
      }
    });
  }

  function queueUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateHeaders);
    }
  }

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(queueUpdate, 50));
  window.addEventListener('resize', queueUpdate);
  queueUpdate();
})();

/**
 * Section layout classes, CTA banners, Google Maps embed, and promo dialog.
 */
(function () {
  // Inject bottom CTA banner above the order-guide page footer
  const caraPesanView = document.getElementById('v-cara-pesan');
  const caraPesanFooter = caraPesanView && caraPesanView.querySelector('footer');
  if (caraPesanFooter) {
    const cta = document.createElement('div');
    cta.className = 'cta';
    cta.innerHTML = '<b>Masih bingung pilih menu?</b><a href="#menu">Lihat Menu</a>';
    caraPesanFooter.before(cta);
  }

  // Tag promo and category sections on the home page
  document.querySelectorAll('#v-beranda h2').forEach((heading) => {
    if (/^Diskon/.test(heading.textContent)) {
      let el = heading;
      while (el.parentElement && el.parentElement.tagName !== 'SECTION') {
        el = el.parentElement;
      }
      el.classList.add('promo');
    }
    if (/^Mau makan/.test(heading.textContent)) {
      const sec = heading.closest('section');
      if (sec) sec.classList.add('kat');
    }
  });

  // Center section headers that have an eyebrow badge
  document.querySelectorAll('h2').forEach((heading) => {
    const badge = heading.previousElementSibling;
    if (!badge || badge.tagName !== 'SPAN' || heading.closest('.promo')) return;

    const block = heading.parentElement;
    block.classList.add('tgh');
    const row = block.parentElement;
    if (
      window.getComputedStyle(row).display === 'flex' &&
      row.style.justifyContent === 'space-between'
    ) {
      row.classList.add('tgh-baris');
    }
  });

  // Replace map placeholder card with embedded Google Maps iframe
  const mapLink = [...document.querySelectorAll('a.peta')].find((a) =>
    a.textContent.startsWith('Buka peta')
  );
  if (mapLink) {
    let card = mapLink.parentElement;
    while (card && !card.style.boxShadow) {
      card = card.parentElement;
    }
    if (card) {
      card.classList.add('kartu-peta');
      card.innerHTML =
        '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4776.49933545383!2d110.47017699999999!3d-7.793534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5119104d6ea7%3A0x5bb87ebb0efab4ea!2sPAWON\'E%20BU%20YANTI%20DAN%20GEPREKAN%20ADIN!5e1!3m2!1sid!2sid!4v1796870378365!5m2!1sid!2sid" ' +
        'title="Peta lokasi di Google Maps" allowfullscreen loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
        '<a class="peta" href="' +
        mapLink.href +
        '" target="_blank" rel="noopener">Buka peta di Google Maps</a>';
    }
  }

  // Promo modal dialog
  const poster = document.getElementById('poster');
  if (poster) {
    const posterImg = poster.querySelector('img');
    if (posterImg) {
      posterImg.src = 'assets/images/hero-geprek.webp';
      posterImg.alt = 'Pelanggan menikmati ayam geprek';
    }

    poster.querySelector('button').addEventListener('click', () => poster.close());
    poster.querySelector('.pesan').addEventListener('click', () => poster.close());
    poster.addEventListener('click', (e) => {
      if (e.target === poster) poster.close();
    });

    setTimeout(() => {
      if (poster.showModal) poster.showModal();
    }, 700);
  }
})();
