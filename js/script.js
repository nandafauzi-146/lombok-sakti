/**
 * Lombok Sakti — script.js
 * Perilaku: modal pesan, favorit, filter menu, hero interaktif,
 * header oval saat scroll, tata letak tambahan, dan peta.
 *
 * CATATAN: tampilan tidak berubah. Atribut data-dc-tpl="35|68|70|71|77|297"
 * masih dipakai CSS, jangan dihapus kecuali CSS ikut diganti.
 */
(() => {
  'use strict';

  /* ======================================================================
     KONFIGURASI & UTILITAS
     ====================================================================== */

  const APP_URLS = {
    GoFood: 'https://gofood.co.id/yogyakarta/restaurant/geprekan-adin-mutihan-d1694ad7-e87c-40ce-a65e-60baba55e0f9',
    GrabFood: 'https://dineout.grab.com/id/id/restaurants/geprekan-adin-madurejo-pandeyan--6-C7WDT6DATRNUA6',
    ShopeeFood: 'https://shopee.co.id/universal-link/now-food/shop/20468043?deep_and_deferred=1&shareChannel=copy_link',
    WhatsApp: 'https://wa.me/6285713007673'
  };

  const LEVEL_NAMES = ['Santai', 'Lumayan', 'Pedas', 'Sakti', 'Ampun'];
  const FAVORITES_KEY = 'lombokSaktiFavorites';

  const MAPS_EMBED_URL =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4776.49933545383!2d110.47017699999999!3d-7.793534!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a5119104d6ea7%3A0x5bb87ebb0efab4ea!2sPAWON%27E%20BU%20YANTI%20DAN%20GEPREKAN%20ADIN!5e1!3m2!1sid!2sid!4v1796870378365!5m2!1sid!2sid';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Aktifkan elemen non-<button> sebagai tombol (Enter / Spasi). */
  function onActivate(el, handler) {
    el.addEventListener('click', handler);
    if (el.tagName === 'BUTTON') return;
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler(e);
      }
    });
  }

  /* ======================================================================
     TOAST
     ====================================================================== */

  const toastEl = $('#toast');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastEl._timer);
    toastEl._timer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2200);
  }

  /** Buka aplikasi pengantaran pada tab baru. */
  function openApp(name) {
    if (APP_URLS[name]) {
      window.open(APP_URLS[name], '_blank', 'noopener');
    }
  }

  /* ======================================================================
     MODAL PILIH LEVEL PEDAS (#sheet)
     ====================================================================== */

  const sheet = $('#sheet');
  let currentOrder = { name: '', lv: 3 };
  let lastTrigger = null; // elemen pemicu, untuk mengembalikan fokus

  function renderSheet() {
    $('h3', sheet).textContent = currentOrder.name;
    $$('.lvls button', sheet).forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i + 1 === currentOrder.lv));
    });
    $('.note', sheet).textContent =
      'Tulis di catatan: Level ' + currentOrder.lv + ' · ' + LEVEL_NAMES[currentOrder.lv - 1];
  }

  function openSheet(order, trigger) {
    currentOrder = order;
    lastTrigger = trigger;
    renderSheet();
    sheet.hidden = false;
    document.body.classList.add('modal-open');
    const active = $('.lvls button[aria-pressed="true"]', sheet);
    if (active) active.focus();
  }

  function closeSheet() {
    sheet.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }

  function initSheet() {
    if (!sheet) return;

    $$('.lvls button', sheet).forEach((btn, i) => {
      btn.addEventListener('click', () => {
        currentOrder.lv = i + 1;
        renderSheet();
      });
    });

    sheet.addEventListener('click', (e) => {
      if (e.target === sheet || e.target.classList.contains('x')) closeSheet();
    });

    sheet.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !sheet.hidden) {
        closeSheet();
        return;
      }

      if (e.key !== 'Tab') return;
      const focusable = $$('button:not([disabled]), a[href]', sheet);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    $$('.apps a', sheet).forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const name = link.textContent.trim();
        closeSheet();
        openApp(name);
      });
    });
  }

  /* ======================================================================
     KARTU MENU: metadata, tombol Pesan, favorit
     ====================================================================== */

  /** Urutan penting: pola pertama yang cocok menang. */
  const CATEGORY_RULES = [
    [/^Mie/, 'Mie'],
    [/^Nasi/, 'Nasi'],
    [/^Tahu/, 'Snack'],
    [/^Es /, 'Minuman']
  ];

  function categoryOf(title) {
    const rule = CATEGORY_RULES.find(([re]) => re.test(title));
    return rule ? rule[1] : 'Geprek';
  }

  function initMenuCards() {
    let favorites = [];
    try {
      favorites = JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
    } catch (_) {
      favorites = [];
    }

    const savedFavorites = new Set(Array.isArray(favorites) ? favorites : []);

    const saveFavorites = () => {
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify([...savedFavorites]));
      } catch (_) {
        showToast('Favorit tidak dapat disimpan pada browser ini.');
      }
    };

    $$('article').forEach((card) => {
      const heading = $('h3', card);
      if (!heading) return;

      const title = heading.textContent.trim();
      const text = card.textContent;

      // Metadata dibaca oleh filter menu.
      card.dataset.lv = (text.match(/Level (\d)/) || [])[1] || '';
      card.dataset.cat = categoryOf(title);
      card.dataset.price = (text.match(/Rp (\d+)\.000/) || [])[1] || '';

      // Tombol "Pesan": buka modal level (kecuali Minuman, yang tidak punya level).
      if (sheet && card.dataset.cat !== 'Minuman') {
        $$('a[href="cara-pesan.html"]', card).forEach((link) => {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            openSheet({ name: title, lv: +card.dataset.lv || 3 }, link);
          });
        });
      }

      // Tombol favorit = <span> terakhir di blok gambar.
      const favElement = $('div:first-child > span:last-child', card);
      if (!favElement || !favElement.querySelector('svg')) return;

      const fav = document.createElement('button');
      fav.type = 'button';
      fav.className = favElement.className;
      fav.innerHTML = favElement.innerHTML;
      fav.style.cssText = favElement.style.cssText;
      fav.style.border = '0';
      fav.style.padding = '0';
      favElement.replaceWith(fav);

      fav.classList.add('fav');
      const setFavoriteState = (on) => {
        fav.classList.toggle('fav-on', on);
        fav.setAttribute('aria-pressed', String(on));
        fav.setAttribute('aria-label', (on ? 'Hapus ' : 'Simpan ') + title + ' dari favorit');
      };
      setFavoriteState(savedFavorites.has(title));

      onActivate(fav, () => {
        const on = !savedFavorites.has(title);
        if (on) savedFavorites.add(title);
        else savedFavorites.delete(title);
        setFavoriteState(on);
        saveFavorites();
        showToast(on ? title + ' disimpan ke favorit' : 'Dihapus dari favorit');
      });
    });
  }

  /* ======================================================================
     TAUTAN APLIKASI PENGANTARAN (di luar modal)
     ====================================================================== */

  function initAppLinks() {
    const APP_LINK_RE = /^(ShopeeFood|GrabFood|GoFood|WhatsApp|Pesan via WhatsApp)/;
    const APP_NAME_RE = /ShopeeFood|GrabFood|GoFood|WhatsApp/;

    $$('a').forEach((link) => {
      const text = link.textContent.trim();
      if (!APP_LINK_RE.test(text)) return;
      if (link.closest('#sheet') || link.getAttribute('href') === 'cara-pesan.html') return;

      const name = text.match(APP_NAME_RE)[0];
      if (!APP_URLS[name]) return;
      link.href = APP_URLS[name];
      link.target = '_blank';
      link.rel = 'noopener';
    });
  }

  /* ======================================================================
     HALAMAN MENU: filter, drawer, animasi kartu
     ====================================================================== */

  function initMenuPage() {
    const menu = $('#v-menu');
    if (!menu) return;

    const aside = $('aside', menu);
    const cards = $$('article', menu);
    const grid = $('.card-grid', menu);
    const sortControl = $('.sort-control select', menu);
    const originalCards = [...cards];

    // Jeda animasi masuk antar kartu.
    cards.forEach((card, i) => card.style.setProperty('--i', i));
    if (!aside) return;

    // Tiga grup filter berurutan: kategori, level pedas, harga.
    const [catGroup, lvGroup, priceGroup] = $$('.filter-group', aside);
    const options = $$('.filter-group > button', aside);
    const countEl = $$('span', menu).find((s) => /^Menampilkan/.test(s.textContent));
    const resetBtn = $('.reset-filter', aside);

    const selectedIn = (group) =>
      $$('.filter-group > button[data-on]', group.parentElement)
        .filter((o) => o.parentElement === group)
        .map((o) => o.dataset.opt);

    function priceMatches(price, range) {
      if (/bawah/.test(range)) return price < 10;
      if (/atas/.test(range)) return price > 18;
      return price >= 10 && price <= 18;
    }

    function applyFilter() {
      const cats = selectedIn(catGroup);
      const levels = selectedIn(lvGroup).map((t) => t[0]);
      const ranges = selectedIn(priceGroup);
      let visible = 0;

      cards.forEach((card) => {
        const ok =
          (!cats.length || cats.includes(card.dataset.cat)) &&
          (!levels.length || levels.includes(card.dataset.lv)) &&
          (!ranges.length || ranges.some((r) => priceMatches(+card.dataset.price, r)));
        card.style.display = ok ? '' : 'none';
        if (ok) visible += 1;
      });

      if (countEl) {
        countEl.innerHTML = visible
          ? 'Menampilkan <b style="color:#1F1514">' + visible + '</b> menu'
          : 'Belum ada menu yang cocok. Coba hapus beberapa filter.';
      }
      updateBadge();
    }

    // --- Opsi filter (checkbox kustom) ---
    options.forEach((opt) => {
      opt.dataset.opt = opt.textContent.trim();
      opt.setAttribute('aria-pressed', 'false');
      onActivate(opt, () => {
        opt.toggleAttribute('data-on');
        opt.setAttribute('aria-pressed', String(opt.hasAttribute('data-on')));
        applyFilter();
      });
    });

    if (resetBtn) {
      onActivate(resetBtn, () => {
        options.forEach((opt) => {
          opt.removeAttribute('data-on');
          opt.setAttribute('aria-pressed', 'false');
        });
        applyFilter();
      });
    }

    const requestedCategory = new URLSearchParams(window.location.search).get('kategori');
    if (requestedCategory) {
      const option = options.find((opt) => opt.dataset.opt === requestedCategory);
      if (option) {
        option.setAttribute('data-on', '');
        option.setAttribute('aria-pressed', 'true');
      }
    }

    if (sortControl && grid) {
      sortControl.addEventListener('change', () => {
        const sorted = [...originalCards];
        if (sortControl.value === 'price-asc') {
          sorted.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
        } else if (sortControl.value === 'price-desc') {
          sorted.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
        } else if (sortControl.value === 'name') {
          sorted.sort((a, b) =>
            $('h3', a).textContent.localeCompare($('h3', b).textContent, 'id')
          );
        } else {
          sorted.sort((a, b) => originalCards.indexOf(a) - originalCards.indexOf(b));
        }
        sorted.forEach((card) => grid.append(card));
      });
    }

    // --- Drawer filter yang bisa dilipat + badge jumlah filter aktif ---
    const heading = $('h3', aside);
    let badge = null;

    function updateBadge() {
      if (!badge) return;
      const active = options.filter((o) => o.hasAttribute('data-on')).length;
      badge.textContent = active;
      badge.hidden = !active;
    }

    if (heading) {
      heading.innerHTML =
        '<button type="button" class="tbl-filter" aria-expanded="false">Filter<b hidden></b>' +
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
        'stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M6 9l6 6 6-6"/></svg></button>';

      const toggleBtn = heading.firstChild;
      badge = $('b', toggleBtn);
      aside.classList.add('tutup'); // awal: tertutup
      let anim;

      toggleBtn.addEventListener('click', () => {
        const open = toggleBtn.getAttribute('aria-expanded') !== 'true';
        const fromHeight = aside.offsetHeight;
        if (anim) anim.cancel();

        toggleBtn.setAttribute('aria-expanded', String(open));
        aside.classList.toggle('tutup', !open);
        const toHeight = aside.offsetHeight;

        if (prefersReducedMotion()) return;

        // Saat menutup, buka dulu sementara agar isi terlihat selama animasi.
        if (!open) aside.classList.remove('tutup');
        anim = aside.animate(
          { height: [fromHeight + 'px', toHeight + 'px'] },
          { duration: 400, easing: 'cubic-bezier(.4,0,.2,1)' }
        );
        anim.onfinish = () => {
          if (!open) aside.classList.add('tutup');
        };
      });
      updateBadge();
    }

    applyFilter();
  }

  /* ======================================================================
     BERANDA: hero interaktif (level pedas, parallax), kartu level, reveal
     ====================================================================== */

  function initHome() {
    const hero = $('#v-beranda [data-dc-tpl="35"]');
    if (!hero) return;

    const WORDS = ['Santai.', 'Lumayan.', 'Pedas.', 'Nendang.', 'Ampun.'];
    const DESCRIPTIONS = [
      'Cabai rawit, aman untuk pemula.',
      'Mulai terasa, masih ramah.',
      'Keringat mulai keluar.',
      'Hanya untuk yang berani.',
      'Siapkan segelas air dingin.'
    ];
    const GLOW_COLORS = ['#6B4A1C', '#8E4A16', '#B33D18', '#C42A1A', '#E4190E'];
    const FALLBACK_IMG = 'assets/hero-geprek.webp';
    const MODEL_IMAGES = [
      FALLBACK_IMG,
      FALLBACK_IMG,
      'assets/model-level3.webp',
      'assets/model-level4.webp',
      'assets/model-level5.webp'
    ];

    // --- Referensi elemen hero ---
    const h1 = $('h1', hero);
    const [smallTitle, bigTitle] = h1.children;
    const titleBlock = h1.parentElement;
    const photo = $('[data-dc-tpl="68"]', hero);
    const photoImg = $('img', photo);
    const chipLevel = $('[data-dc-tpl="70"]', hero);
    const chipApps = $('[data-dc-tpl="77"]', hero);
    const lowBlock = photo.nextElementSibling;
    const badge = titleBlock.firstElementChild;

    // Kelas animasi masuk (definisi ada di css/style.css).
    badge.classList.add('h-badge');
    smallTitle.classList.add('h-small');
    bigTitle.classList.add('h-big');
    photo.classList.add('h-photo');
    chipLevel.classList.add('h-chip');
    chipApps.classList.add('h-chip', 'h-chip2');
    lowBlock.classList.add('h-low');

    const glow = document.createElement('div');
    glow.className = 'h-glow';
    hero.insertBefore(glow, hero.firstChild);

    // --- Pemilih level pedas ---
    const picker = document.createElement('div');
    picker.className = 'lvpick';
    picker.innerHTML =
      '<div class="row" role="group" aria-label="Pilih level pedas"><span class="lab">Level pedas</span>' +
      LEVEL_NAMES.map(
        (name, i) =>
          '<button class="lvb" data-n="' + (i + 1) + '" aria-pressed="false" aria-label="Level ' +
          (i + 1) + ' ' + name + '">' + (i + 1) + '</button>'
      ).join('') +
      '</div><div class="lvdesc" aria-live="polite"></div>';
    lowBlock.insertBefore(picker, $('p', lowBlock));

    const bars = $$('[data-dc-tpl="71"] > span', chipLevel);
    const chipText = chipLevel.firstChild; // node teks "Level N · Nama"
    const descEl = $('.lvdesc', picker);
    let activeLevel = 0;

    // Preload gambar model agar pergantian level mulus.
    [...new Set(MODEL_IMAGES)].forEach((src) => {
      new Image().src = src;
    });

    function setLevel(level, isInitial = false) {
      if (level === activeLevel) return;
      activeLevel = level;
      const name = LEVEL_NAMES[level - 1];

      $$('.lvb', picker).forEach((btn) => {
        btn.setAttribute('aria-pressed', String(+btn.dataset.n === level));
      });

      // Kata besar + animasi pergantian (level 5 ditambah efek getar).
      bigTitle.textContent = WORDS[level - 1];
      bigTitle.classList.remove('swap', 'l5');
      if (!isInitial) {
        void bigTitle.offsetWidth; // paksa reflow agar animasi terulang
        bigTitle.classList.add('swap');
        if (level === 5) bigTitle.classList.add('l5');
      }

      if (photoImg) {
        const next = MODEL_IMAGES[level - 1] || FALLBACK_IMG;
        if (photoImg.getAttribute('src') !== next) photoImg.src = next;
        photoImg.alt =
          'Model ekspresi level ' + level + ' · ' + name + ' menikmati ayam geprek Lombok Sakti';
      }

      hero.style.setProperty('--glow', GLOW_COLORS[level - 1]);
      glow.style.opacity = 0.55 + level * 0.07;
      chipText.nodeValue = 'Level ' + level + ' · ' + name;

      bars.forEach((bar, i) => {
        bar.style.transition = 'background .3s ' + i * 60 + 'ms';
        bar.style.background = i < level ? 'rgb(211, 32, 26)' : 'rgb(240, 221, 213)';
      });

      descEl.innerHTML = '<b>Level ' + level + ' · ' + name + '</b> — ' + DESCRIPTIONS[level - 1];
    }

    picker.addEventListener('click', (e) => {
      const btn = e.target.closest('.lvb');
      if (btn) setLevel(+btn.dataset.n);
    });
    setLevel(4, true);

    // --- Parallax pointer (hanya perangkat dengan kursor) ---
    if (window.matchMedia('(pointer:fine)').matches) {
      hero.addEventListener('pointermove', (e) => {
        const rect = hero.getBoundingClientRect();
        hero.classList.add('parallax-active');
        hero.style.setProperty('--mx', (((e.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
        hero.style.setProperty('--my', (((e.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
      });
      hero.addEventListener('pointerleave', () => {
        hero.classList.remove('parallax-active');
        hero.style.setProperty('--mx', 0);
        hero.style.setProperty('--my', 0);
      });
    }

    // --- Kartu level di bawah hero: klik = ganti level hero + scroll ke atas ---
    $$('#v-beranda .grid-5 > div').forEach((card, i) => {
      const level = i + 1;
      card.setAttribute('data-card', '');
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', 'Coba level ' + level + ' ' + LEVEL_NAMES[i] + ' di atas');
      onActivate(card, () => {
        setLevel(level);
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    });

    initScrollReveal(hero.closest('section'));
  }

  /** Animasi muncul saat di-scroll untuk semua seksi beranda kecuali hero. */
  function initScrollReveal(heroSection) {
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      });
    });

    const reveal = (el, delay) => {
      el.classList.add('rv');
      el.style.setProperty('--d', delay + 's');
      io.observe(el);
    };

    $$('#v-beranda section').forEach((section) => {
      if (section === heroSection || !section.firstElementChild) return;

      [...section.firstElementChild.children].forEach((child, i) => {
        const isGroup =
          i > 0 && child.children.length >= 2 && /grid|flex/.test(getComputedStyle(child).display);

        if (isGroup) {
          // Anak-anak grup muncul berurutan (stagger 90ms).
          [...child.children].forEach((item, j) => reveal(item, j * 0.09));
        } else {
          reveal(child, i * 0.05);
        }
      });
    });
  }

  /* ======================================================================
     HEADER: navigasi ikon (mobile) + mode "oval" saat scroll (desktop)
     ====================================================================== */

  const ICON_ATTRS =
    'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const NAV_ICONS = {
    'index.html': '<svg ' + ICON_ATTRS + '><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/></svg>',
    'menu.html': '<svg ' + ICON_ATTRS + '><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M15 3v18M15 3c3 0 4 3 4 6s-1 4-4 4"/></svg>',
    'tentang.html': '<svg ' + ICON_ATTRS + '><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    'cara-pesan.html': '<svg ' + ICON_ATTRS + '><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>'
  };
  function initHeader() {
    // Ikon + label pada link navigasi (ikon tampil di mobile lewat CSS).
    $$('header nav a').forEach((link) => {
      const icon = NAV_ICONS[link.getAttribute('href')];
      if (!icon || $('.nav-ico', link)) return;

      const label = link.textContent.trim();
      link.setAttribute('aria-label', label);
      link.title = label;
      link.innerHTML =
        '<span class="nav-ico" aria-hidden="true">' + icon + '</span>' +
        '<span class="nav-label">' + label + '</span>';
    });

    /**
     * Ubah header antara mode penuh <-> oval tanpa lonjakan layout:
     * margin-bottom mengompensasi selisih tinggi karena header sticky mengecil.
     */
    function setOvalState(header, makeOval) {
      const els = [header, ...header.children];
      els.forEach((el) => el.style.setProperty('transition', 'none', 'important'));

      const wasOval = header.classList.contains('oval');
      const prevMargin = header.style.marginBottom;

      // Ukur tinggi kedua mode tanpa transisi.
      header.style.removeProperty('margin-bottom');
      header.classList.remove('oval');
      const fullHeight = header.offsetHeight;
      header.classList.add('oval');
      const ovalHeight = header.offsetHeight;

      // Kembalikan state semula, lalu nyalakan transisi lagi.
      header.classList.toggle('oval', wasOval);
      if (prevMargin) header.style.setProperty('margin-bottom', prevMargin, 'important');
      void header.offsetHeight;
      els.forEach((el) => el.style.removeProperty('transition'));
      void header.offsetHeight;

      header.classList.toggle('oval', makeOval);
      header.style.setProperty(
        'margin-bottom',
        (makeOval ? Math.max(0, fullHeight - ovalHeight) : 0) + 'px',
        'important'
      );
    }

    let scheduled = false;

    function update() {
      scheduled = false;
      const isMobile = window.innerWidth <= 768;

      $$('header').forEach((header) => {
        if (isMobile) {
          header.classList.remove('oval');
          header.style.removeProperty('margin-bottom');
          const shouldFloat = window.scrollY > 40;
          if (header.classList.contains('floating') !== shouldFloat) {
            header.classList.toggle('floating', shouldFloat);
          }
          return;
        }
        if (!header.offsetHeight) return;

        // Histeresis (80px masuk, 30px keluar) mencegah berkedip.
        const isOval = header.classList.contains('oval');
        if (!isOval && window.scrollY > 80) setOvalState(header, true);
        else if (isOval && window.scrollY < 30) setOvalState(header, false);
      });
    }

    const queueUpdate = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    };

    window.addEventListener('scroll', queueUpdate, { passive: true });
    window.addEventListener('resize', queueUpdate);
    queueUpdate();
  }

  /* ======================================================================
     TATA LETAK TAMBAHAN: CTA, promo, kategori, judul seksi, dan peta
     ====================================================================== */

  function initLayout() {
    // Banner CTA di atas footer halaman Cara Pesan (dilewati jika sudah ada di HTML).
    const footer = $('#v-cara-pesan footer');
    if (footer && !$('.cta', footer.parentElement)) {
      const cta = document.createElement('div');
      cta.className = 'cta';
      cta.innerHTML = '<b>Masih bingung pilih menu?</b><a href="menu.html">Lihat Menu</a>';
      footer.before(cta);
    }

    // Tandai blok promo & seksi kategori di beranda.
    $$('#v-beranda h2').forEach((h2) => {
      if (/^Diskon/.test(h2.textContent)) {
        let el = h2;
        while (el.parentElement && el.parentElement.tagName !== 'SECTION') el = el.parentElement;
        el.classList.add('promo');
      }
      if (/^Mau makan/.test(h2.textContent)) {
        const section = h2.closest('section');
        if (section) section.classList.add('kat');
      }
    });

    const categoryNames = ['Geprek', 'Mie', 'Nasi', 'Snack', 'Minuman'];
    $$('a[href="menu.html"]').forEach((link) => {
      const label = link.textContent.trim();
      if (categoryNames.includes(label)) {
        link.href = 'menu.html?kategori=' + encodeURIComponent(label);
      }
    });

    // Judul seksi yang punya "eyebrow" di atasnya dirata-tengahkan.
    $$('h2').forEach((h2) => {
      const eyebrow = h2.previousElementSibling;
      if (!eyebrow || eyebrow.tagName !== 'SPAN' || h2.closest('.promo')) return;

      const block = h2.parentElement;
      block.classList.add('tgh');
      const row = block.parentElement;
      if (getComputedStyle(row).display === 'flex' && row.style.justifyContent === 'space-between') {
        row.classList.add('tgh-baris');
      }

    });

    initMap();
  }

  function initPageLoader() {
    const loader = $('#muat');
    if (!loader) return;

    $$('a[href]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          link.target === '_blank'
        ) {
          return;
        }

        const destination = new URL(link.href, window.location.href);
        if (
          destination.origin !== window.location.origin ||
          destination.pathname === window.location.pathname
        ) {
          return;
        }

        e.preventDefault();
        loader.hidden = false;
        document.body.setAttribute('aria-busy', 'true');
        window.setTimeout(() => {
          window.location.href = destination.href;
        }, 160);
      });
    });
  }

  function initPromoDialog() {
    const poster = $('#poster');
    if (!poster || typeof poster.showModal !== 'function') return;

    const key = 'lombokSaktiPromoSeen';
    let seen = false;
    try {
      seen = localStorage.getItem(key) === '1';
      if (!seen) localStorage.setItem(key, '1');
    } catch (_) {
      seen = false;
    }

    const close = () => poster.close();
    $('button', poster).addEventListener('click', close);
    $('.pesan', poster).addEventListener('click', close);
    poster.addEventListener('click', (e) => {
      if (e.target === poster) close();
    });

    if (!seen) {
      window.setTimeout(() => poster.showModal(), 700);
    }
  }

  /** Ganti kartu peta placeholder dengan iframe Google Maps (jika belum ada). */
  function initMap() {
    const card = $('.map-card');
    if (!card || $('iframe', card)) return;

    const iframe = document.createElement('iframe');
    iframe.src = MAPS_EMBED_URL;
    iframe.title = 'Peta lokasi di Google Maps';
    iframe.loading = 'lazy';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';

    card.classList.add('kartu-peta');
    card.replaceChildren(iframe);
  }

  /* ======================================================================
     INISIALISASI
     ====================================================================== */

  initSheet();
  initMenuCards();
  initAppLinks();
  initMenuPage();
  initHome();
  initHeader();
  initLayout();
  initPageLoader();
  initPromoDialog();
})();