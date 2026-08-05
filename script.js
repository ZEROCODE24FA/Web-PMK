(function(){
  "use strict";

  /* ---------- Header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navBackdrop = document.getElementById('navBackdrop');
  function closeNav(){
    navToggle.classList.remove('open');
    mainNav.classList.remove('open');
    navBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
  navToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navBackdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  navBackdrop.addEventListener('click', closeNav);
  document.querySelectorAll('.main-nav a').forEach(a => a.addEventListener('click', closeNav));

  /* ---------- Active nav link on scroll ---------- */
  const sections = ['home','tentang','visi','misi','pelayanan','blog','form','galeri']
    .map(id => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll('.nav-link');
  const navMap = { home:'home', tentang:'tentang', visi:'visi', misi:'visi', pelayanan:'pelayanan', blog:'blog', form:'form', galeri:'galeri' };

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const targetId = navMap[entry.target.id] || entry.target.id;
        navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + targetId));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(s => spy.observe(s));

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-stagger');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObs.observe(el));

  const misiTrack = document.getElementById('misiTrack');
  const misiObs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ misiTrack.classList.add('in'); misiObs.unobserve(misiTrack); } });
  }, { threshold: 0.3 });
  if(misiTrack) misiObs.observe(misiTrack);

  /* ---------- Hero light particles ---------- */
  const particleWrap = document.getElementById('particles');
  const PARTICLE_COUNT = window.innerWidth < 720 ? 16 : 30;
  for(let i=0; i<PARTICLE_COUNT; i++){
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 2 + Math.random()*4;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random()*100 + '%';
    p.style.setProperty('--dx', (Math.random()*60 - 30) + 'px');
    const duration = 9 + Math.random()*10;
    p.style.animationDuration = duration + 's';
    p.style.animationDelay = (Math.random()*duration) + 's';
    particleWrap.appendChild(p);
  }

  /* ---------- Modal (Kartu Doa / Kesaksian / Mahasiswa Baru) ---------- */
  const overlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');
  const successClose = document.getElementById('successClose');
  const formArea = document.getElementById('formArea');
  const formSuccess = document.getElementById('formSuccess');
  const modalForm = document.getElementById('modalForm');

  const modalTitle = document.getElementById('modalTitle');
  const modalSub = document.getElementById('modalSub');
  const modalIcon = document.getElementById('modalIcon');
  const lblPesan = document.getElementById('lblPesan');
  const inpPesan = document.getElementById('inpPesan');

  const fieldProdi = document.getElementById('fieldProdi');
  const fieldAngkatan = document.getElementById('fieldAngkatan');
  const fieldWA = document.getElementById('fieldWA');
  const fieldEmail = document.getElementById('fieldEmail');
  const fieldAnon = document.getElementById('fieldAnon');
  const inpAnon = document.getElementById('inpAnon');
  const inpNama = document.getElementById('inpNama');

  const icons = {
    doa: '<svg viewBox="0 0 24 24" fill="none" stroke="#F4D58D" stroke-width="1.8"><path d="M12 21C7 17 3 13.5 3 9.5 3 6.5 5.5 4 8.5 4c1.7 0 3 .8 3.5 2 .5-1.2 1.8-2 3.5-2C18.5 4 21 6.5 21 9.5 21 13.5 17 17 12 21z"/></svg>',
    kesaksian: '<svg viewBox="0 0 24 24" fill="none" stroke="#F4D58D" stroke-width="1.8"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>',
    baru: '<svg viewBox="0 0 24 24" fill="none" stroke="#F4D58D" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>'
  };

  const configs = {
    doa: {
      title: 'Kartu Doa', sub: 'Bagikan pergumulanmu, mari kita doakan bersama.',
      pesan: 'Pokok Doa', showAnon:true, showAcademic:false, successTitle:'Kartu doa terkirim',
      successText:'Pokok doamu sudah kami terima dan akan didoakan bersama. Tuhan menyertai.'
    },
    kesaksian: {
      title: 'Kartu Kesaksian', sub: 'Ceritakan karya Tuhan dalam hidupmu untuk menguatkan sesama.',
      pesan: 'Kesaksianmu', showAnon:true, showAcademic:false, successTitle:'Kesaksian terkirim',
      successText:'Terima kasih sudah berbagi. Kisahmu akan menjadi berkat bagi banyak orang.'
    },
    baru: {
      title: 'Mahasiswa Baru', sub: 'Daftar dan bergabunglah bersama keluarga PMK SV UNS.',
      pesan: 'Pesan atau Harapan (opsional)', showAnon:false, showAcademic:true, successTitle:'Pendaftaran berhasil',
      successText:'Selamat bergabung! Tim kami akan segera menghubungimu lewat WhatsApp.'
    }
  };

  let currentKey = 'doa';

  function openModal(key){
    currentKey = key;
    const cfg = configs[key] || configs.doa;

    // Pastikan form field bawaan tampil lagi (jaga-jaga kalau sebelumnya dalam mode embed)
    modalForm.style.display = '';
    const existingEmbed = document.getElementById('embedWrap');
    if(existingEmbed) existingEmbed.remove();

    modalTitle.textContent = cfg.title;
    modalSub.textContent = cfg.sub;
    modalIcon.innerHTML = icons[key] || icons.doa;
    lblPesan.textContent = cfg.pesan;
    inpPesan.placeholder = key === 'baru' ? 'Tuliskan pesan atau harapanmu...' : 'Tuliskan di sini...';

    fieldAnon.style.display = cfg.showAnon ? 'flex' : 'none';
    fieldProdi.style.display = cfg.showAcademic ? 'block' : 'none';
    fieldAngkatan.style.display = cfg.showAcademic ? 'block' : 'none';
    fieldWA.style.display = cfg.showAcademic ? 'block' : 'none';
    fieldEmail.style.display = cfg.showAcademic ? 'block' : 'none';

    inpAnon.checked = false;
    modalForm.reset();
    formArea.style.display = 'block';
    formSuccess.classList.remove('show');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => inpNama.focus(), 350);
  }

  function closeModal(){
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(btn.getAttribute('data-open-modal'));
    });
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if(e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if(e.key === 'Escape'){ closeModal(); closeLightbox(); } });

  modalForm.addEventListener('submit', function(e){
    e.preventDefault();
    const cfg = configs[currentKey] || configs.doa;

    // Simpan submission secara lokal di browser (tanpa server backend)
    try{
      const entry = {
        jenis: currentKey,
        nama: inpAnon.checked ? 'Anonim' : (inpNama.value || 'Tanpa nama'),
        prodi: document.getElementById('inpProdi').value || null,
        angkatan: document.getElementById('inpAngkatan').value || null,
        wa: document.getElementById('inpWA').value || null,
        email: document.getElementById('inpEmail').value || null,
        pesan: inpPesan.value || '',
        waktu: new Date().toISOString()
      };
      const key = 'pmksvuns_submissions';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.push(entry);
      localStorage.setItem(key, JSON.stringify(existing));
    }catch(err){ /* localStorage tidak tersedia — lanjutkan tanpa penyimpanan */ }

    document.getElementById('successTitle').textContent = cfg.successTitle;
    document.getElementById('successText').textContent = cfg.successText;
    formArea.style.display = 'none';
    formSuccess.classList.add('show');
  });

  successClose.addEventListener('click', closeModal);

  /* ---------- Gallery lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxInner = document.getElementById('lightboxInner');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gal-item').forEach(item => {
    item.addEventListener('click', () => {
      const svg = item.querySelector('img').outerHTML;
      const caption = item.getAttribute('data-caption') || '';
      lightboxInner.innerHTML = svg + '<p>' + caption + '</p>';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeLightbox(){
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

  /* ---------- Toast (opsional, dipakai untuk aksi lain di masa depan) ---------- */
  window.showToast = function(msg){
    const toast = document.getElementById('toast');
    document.getElementById('toastText').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  };

  /* ---------- Embed modal (untuk card bertipe "embed", mis. Google Form) ---------- */
  function openEmbedModal(title, url){
    modalTitle.textContent = title;
    modalSub.textContent = '';
    modalIcon.innerHTML = '';

    // Sembunyikan form field bawaan (bukan dihapus dari HTML, cuma disembunyikan)
    modalForm.style.display = 'none';

    // Buang embed lama kalau ada, lalu buat wadah iframe baru
    const existingEmbed = document.getElementById('embedWrap');
    if(existingEmbed) existingEmbed.remove();
    const embedWrap = document.createElement('div');
    embedWrap.id = 'embedWrap';
    embedWrap.innerHTML = `<iframe src="${url}" width="100%" height="500" frameborder="0" style="border-radius:12px;">Loading…</iframe>`;
    formArea.appendChild(embedWrap);

    formArea.style.display = 'block';
    formSuccess.classList.remove('show');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

/* ---------- Dynamic Form Cards (Google Sheet) ---------- */

const API_URL = "https://script.google.com/macros/s/AKfycbyUnvSgmV9kjCzm37j95I90GWD3TJEW3iHEyGauCHiDQTIwH52GGfSi58KPhJMfUvO6/exec";

async function loadFormCards(){

    const container = document.getElementById("formContainer");

    container.innerHTML = "Memuat...";

    try{

        const res = await fetch(API_URL);

        const data = await res.json();

        container.innerHTML = "";

        data.forEach(item=>{

            container.innerHTML += `
                <div class="form-card">

                    <h3>${item.judul}</h3>

                    <p>${item.deskripsi}</p>

                    <a
                        href="${item.link}"
                        target="_blank"
                        class="btn btn-gold">

                        Buka Form

                    </a>

                </div>
            `;

        });

    }catch(err){

        container.innerHTML="Gagal memuat data";

        console.error(err);

    }

}

loadFormCards();

})();