const __yieldToMain = () => (globalThis.scheduler && typeof globalThis.scheduler.yield === "function") ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0));
(() => {
  'use strict';

  const SKUS = [
    // PILLAR 01: FIRST AID & TACTICAL TRAUMA (6)
    { id: 'WF05-FA72', cat: 'TRAUMA', name: '72H Disaster First Aid Backpack (42-Pc Module)', spec: '600D Ripstop Red · CE / FDA Class I / ISO 13485', pack: 4, unit: 'sets', cbm: 0.068, gw: 14.5, moq: 50, def: 160 },
    { id: 'WF05-IFAK', cat: 'TRAUMA', name: 'IFAK Tactical Trauma Clamshell Pouch', spec: 'CoTCCC Standard · Aluminum Windlass Tourniquet + Shears', pack: 20, unit: 'sets', cbm: 0.064, gw: 17.2, moq: 20, def: 40 },
    { id: 'WF05-IP67', cat: 'TRAUMA', name: 'IP67 Waterproof Hard Medical Responder Case', spec: 'Dust/Waterproof PP Shell · Pressure Valve · CE / FDA', pack: 4, unit: 'pcs', cbm: 0.112, gw: 19.6, moq: 20, def: 30 },
    { id: 'WF05-FA4P', cat: 'TRAUMA', name: '4-Person Family 72H Evacuation Trauma Pack', spec: '40L 600D Ripstop · Triple Reflective Trim · 118-Pc Kit', pack: 2, unit: 'sets', cbm: 0.078, gw: 16.4, moq: 30, def: 0 },
    { id: 'WF05-VFAK', cat: 'TRAUMA', name: 'Vehicle Headrest MOLLE Trauma & Burn Kit', spec: 'DIN 13164 / ANSI Class A · Rip-Away Panel', pack: 16, unit: 'sets', cbm: 0.058, gw: 13.8, moq: 25, def: 0 },
    { id: 'WF05-TRQ2', cat: 'TRAUMA', name: 'Metal Windlass Tourniquet & Hemostatic Gauze Refill', spec: 'Anodized Aluminum Rod · Kaolin Z-Fold Sterile Pack', pack: 100, unit: 'sets', cbm: 0.048, gw: 14.0, moq: 20, def: 0 },

    // PILLAR 02: FLOOD RESPONSE & WATER SURVIVAL (6)
    { id: 'WF05-FL30', cat: 'FLOOD', name: '30L Waterproof PVC Flood Survival Kit', spec: 'IPX6 HF-Welded 500D PVC · 20m Throw Rope + SOLAS Ration', pack: 10, unit: 'sets', cbm: 0.082, gw: 18.0, moq: 20, def: 80 },
    { id: 'WF05-SB20', cat: 'FLOOD', name: 'Water-Activated Expanding Sandless Flood Bags', spec: '400x600mm Heavy Canvas + SAP Core · 3-Min Expansion', pack: 50, unit: 'pcs', cbm: 0.052, gw: 22.5, moq: 40, def: 100 },
    { id: 'WF05-WP01', cat: 'FLOOD', name: '0.01um Portable Hand-Pump Water Purifier Set', spec: 'Hollow-Fiber UF + Activated Carbon · 2,000L Capacity · SGS', pack: 20, unit: 'sets', cbm: 0.058, gw: 15.3, moq: 20, def: 30 },
    { id: 'WF05-FL20', cat: 'FLOOD', name: '20L Compact Hi-Vis Orange Roll-Top Dry Pack', spec: '500D HF-Welded PVC · IPX6 · Buoyant Emergency Shell', pack: 20, unit: 'pcs', cbm: 0.066, gw: 13.5, moq: 30, def: 0 },
    { id: 'WF05-TR25', cat: 'FLOOD', name: '25m Floating Reflective Water Rescue Throw Bag', spec: '8mm Polypropylene Floating Rope · 6kN Tensile · Hi-Vis', pack: 20, unit: 'sets', cbm: 0.054, gw: 15.8, moq: 25, def: 0 },
    { id: 'WF05-SR5Y', cat: 'FLOOD', name: '5-Year Shelf-Life SOLAS Emergency Ration & Water Box', spec: '2,400 kcal Vacuum Bar + 6x125mL Sterile Water Pouches', pack: 12, unit: 'sets', cbm: 0.044, gw: 19.2, moq: 40, def: 0 },

    // PILLAR 03: STERILE MEDICAL PPE & RESPIRATORY (6)
    { id: 'WF05-IG45', cat: 'PPE', name: 'AAMI Level-3 Sterile SMS Isolation Gown', spec: '45gsm Sky-Blue SMS · Ultrasonic Seams · EN 13795 · EO', pack: 100, unit: 'pcs', cbm: 0.062, gw: 9.8, moq: 50, def: 120 },
    { id: 'WF05-CV65', cat: 'PPE', name: 'Type 4B/5B/6B Blue-Taped Protective Coverall', spec: '65gsm Microporous Laminate · EN 14126 Bio-Barrier · Cat III', pack: 50, unit: 'pcs', cbm: 0.066, gw: 11.5, moq: 40, def: 60 },
    { id: 'WF05-FH30', cat: 'PPE', name: 'EN 403 Fire Smoke Escape Hood & Rescue Tool Kit', spec: 'EN 403:2004 · 30-Min CO / HCN / Smoke Canister · Anti-Fog', pack: 20, unit: 'sets', cbm: 0.074, gw: 18.6, moq: 20, def: 30 },
    { id: 'WF05-FFP3', cat: 'PPE', name: 'EN 149 FFP3 Valved Foldable Particulate Respirator', spec: 'CE 2834 · Individual Hygienic Pouch · Nose Foam Seal', pack: 400, unit: 'pcs', cbm: 0.056, gw: 8.6, moq: 30, def: 0 },
    { id: 'WF05-NG05', cat: 'PPE', name: 'Powder-Free Heavy-Duty 5mil Nitrile Exam Gloves', spec: 'EN 374 / ASTM D6319 · 100 pcs/box x 10 boxes/ctn', pack: 1000, unit: 'pcs', cbm: 0.038, gw: 7.4, moq: 50, def: 0 },
    { id: 'WF05-GOG1', cat: 'PPE', name: 'Indirect-Vent Anti-Fog Chemical Splash Safety Goggles', spec: 'EN 166 1B34 · Polycarbonate Lens · Over-Prescription Fit', pack: 100, unit: 'pcs', cbm: 0.064, gw: 11.2, moq: 25, def: 0 },

    // PILLAR 04: RELIEF SHELTERS, BEDDING & POWER (6)
    { id: 'WF05-RT12', cat: 'SHELTER', name: '12m2 Heavy-Duty Galvanized Disaster Relief Tent', spec: 'UNHCR Spec · 3.0x4.0m · 600D FR PVC Canopy · Ø38mm Frame', pack: 1, unit: 'set', cbm: 0.165, gw: 58.0, moq: 30, def: 80 },
    { id: 'WF05-SC02', cat: 'SHELTER', name: 'Foldable Rescue Stretcher, Relief Cot & Blanket Set', spec: '159kg Rated · 600D PVC Cot + 70% Wool Thermal Blanket', pack: 2, unit: 'sets', cbm: 0.056, gw: 15.8, moq: 30, def: 80 },
    { id: 'WF05-PS2K', cat: 'SHELTER', name: '2000W LiFePO4 Power Station, Solar Panel & Radio Kit', spec: 'UN38.3 / CE / PSE · 2,048Wh (3,500+ Cycles) + 200W Solar', pack: 1, unit: 'set', cbm: 0.065, gw: 30.6, moq: 20, def: 51 },
    { id: 'WF05-WB70', cat: 'SHELTER', name: 'UNHCR Standard 70% Wool Relief Blanket (Vacuum Bale)', spec: '150x200cm · 1.8kg/pc · Flame-Retardant Stitched Edges', pack: 25, unit: 'pcs', cbm: 0.128, gw: 46.5, moq: 20, def: 0 },
    { id: 'WF05-SL20', cat: 'SHELTER', name: '200W IP67 Foldable Monocrystalline Solar Blanket', spec: '23.4% Cell Efficiency · ETFE Laminated · MC4 / Anderson', pack: 4, unit: 'pcs', cbm: 0.062, gw: 28.4, moq: 20, def: 0 },
    { id: 'WF05-NR05', cat: 'SHELTER', name: 'NOAA Hand-Crank Solar Emergency Radio & LED Lantern', spec: '4,000mAh Power Bank · IPX4 · SOS Beacon + Reading Lamp', pack: 40, unit: 'pcs', cbm: 0.054, gw: 16.2, moq: 25, def: 0 }
  ];

  const PRESETS = {
    municipal: {
      'WF05-FA72': 160, 'WF05-IFAK': 40, 'WF05-IP67': 30, 'WF05-FL30': 80,
      'WF05-SB20': 100, 'WF05-WP01': 30, 'WF05-IG45': 120, 'WF05-CV65': 60,
      'WF05-FH30': 30, 'WF05-RT12': 80, 'WF05-SC02': 80, 'WF05-PS2K': 51
    },
    flood: {
      'WF05-FL30': 200, 'WF05-SB20': 220, 'WF05-WP01': 75, 'WF05-TR25': 60,
      'WF05-RT12': 110, 'WF05-SC02': 110, 'WF05-PS2K': 55
    },
    ppe: {
      'WF05-IG45': 140, 'WF05-CV65': 90, 'WF05-FH30': 35, 'WF05-FFP3': 55,
      'WF05-FA72': 50, 'WF05-IFAK': 35
    },
    clear: {}
  };

  const state = {
    qty: {},
    mode: 'pallet',
    cat: 'ALL',
    search: ''
  };
  SKUS.forEach(s => { state.qty[s.id] = s.def; });

  const scenes = [1, 2, 3, 4, 5].map(i => document.getElementById('scene-' + i));
  const beats = [1, 2, 3, 4, 5].map(i => document.getElementById('beat-' + i));
  const dots = Array.from(document.querySelectorAll('.rail-dots .dot'));
  const msegs = Array.from(document.querySelectorAll('.mobile-progress .mseg'));
  const t12 = document.getElementById('trans-12');
  const t23 = document.getElementById('trans-23');
  const t34 = document.getElementById('trans-34');
  const t45 = document.getElementById('trans-45');
  const doorL = t45.querySelector('.door-left');
  const doorR = t45.querySelector('.door-right');
  const coverTitle = document.getElementById('coverTitle');
  const s1Mid = scenes[0].querySelector('.z-mid');
  const s1Near = scenes[0].querySelector('.z-near');

  const CHAPTER_P = [0, 0.25, 0.50, 0.75, 1.0];
  let currentP = 0;
  let targetP = 0;
  let animId = null;
  let animStart = 0;
  let animFrom = 0;
  let animTo = 0;
  const TRANS_MS = 1550;
  let activeChapter = 0;
  let wheelLockUntil = 0;
  let touchStartY = 0;
  let mobileSnapTimer = null;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  const isMobilePortrait = () => window.matchMedia('(max-width: 900px) and (orientation: portrait)').matches;
  let pointerX = 0, pointerY = 0, curPX = 0, curPY = 0;
  let anyDialogOpen = false;

  function hydrateLazyMedia() {
    const mobile = isMobilePortrait();
    const groups = ['#trans-12', '#scene-2', '#trans-23', '#scene-3', '#trans-34', '#scene-4', '#trans-45', '#scene-5'];
    const runIdle = window.requestIdleCallback || ((fn) => setTimeout(fn, 160));
    const hydrateBox = (sel) => {
      const box = document.querySelector(sel);
      if (!box) return Promise.resolve();
      box.querySelectorAll('source[data-srcset]').forEach(s => {
        if (s.dataset.srcset) { s.setAttribute('srcset', s.dataset.srcset); s.removeAttribute('data-srcset'); }
      });
      const ps = Array.from(box.querySelectorAll('img[data-src]')).map(img => new Promise(res => {
        const target = mobile && img.dataset.msrc ? img.dataset.msrc : img.dataset.src;
        if (!target || img.getAttribute('src') === target) { res(); return; }
        const done = () => { if (typeof img.decode === 'function') img.decode().then(res).catch(res); else res(); };
        img.addEventListener('load', done, { once: true });
        img.addEventListener('error', res, { once: true });
        img.setAttribute('src', target);
      }));
      return Promise.all(ps);
    };
    let chain = Promise.resolve();
    groups.forEach((sel, idx) => {
      chain = chain.then(() => idx < 2 ? hydrateBox(sel) : new Promise(r => runIdle(() => hydrateBox(sel).then(r), { timeout: 2200 })));
    });
  }
  window.addEventListener('load', function(){ hydrateLazyMedia(); }, { once: true });
  window.addEventListener('resize', hydrateLazyMedia);

  function easeTheatrical(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function maxScrollY() {
    return Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  }

  function syncNativeScroll(p) {
    const y = Math.round(p * maxScrollY());
    if (Math.abs(window.scrollY - y) > 4) {
      window.scrollTo({ top: y, behavior: 'auto' });
    }
  }

  function goToChapter(idx) {
    const clamped = Math.max(0, Math.min(4, idx));
    activeChapter = clamped;
    animFrom = currentP;
    animTo = CHAPTER_P[clamped];
    if (Math.abs(animTo - animFrom) < 0.0005) {
      currentP = animTo;
      renderStage(currentP);
      return;
    }
    animStart = performance.now();
    if (animId) cancelAnimationFrame(animId);
    const step = (now) => {
      const raw = Math.min(1, (now - animStart) / TRANS_MS);
      currentP = animFrom + (animTo - animFrom) * easeTheatrical(raw);
      renderStage(currentP);
      syncNativeScroll(currentP);
      if (raw < 1) {
        animId = requestAnimationFrame(step);
      } else {
        animId = null;
        currentP = animTo;
        renderStage(currentP);
        syncNativeScroll(currentP);
      }
    };
    animId = requestAnimationFrame(step);
  }

  function setActiveIndicators(idx) {
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    msegs.forEach((m, i) => m.classList.toggle('active', i <= idx));
  }

  function renderStage(p) {
    const seg = p * 4;
    const nearest = Math.round(seg);
    setActiveIndicators(nearest);

    scenes.forEach((sc, i) => {
      let visible = false;
      let clip = 'none';
      if (i === 0) {
        visible = seg < 1.0;
      } else if (i === 1) {
        if (seg >= 0 && seg < 2.0) {
          visible = true;
          if (seg < 1.0) {
            const pct = Math.max(0, Math.min(100, (1 - seg) * 100));
            clip = `inset(0 0 0 ${pct.toFixed(2)}%)`;
          }
        }
      } else if (i === 2) {
        if (seg >= 1.0 && seg < 3.0) {
          visible = true;
          if (seg < 2.0) {
            const u = seg - 1.0;
            const r = Math.max(0, Math.min(145, u * 145));
            clip = `circle(${r.toFixed(2)}% at 50% 50%)`;
          }
        }
      } else if (i === 3) {
        if (seg >= 2.0 && seg < 4.0) {
          visible = true;
          if (seg < 3.0) {
            const u = seg - 2.0;
            const pct = Math.max(0, Math.min(100, (1 - u) * 100));
            clip = `inset(0 ${pct.toFixed(2)}% 0 0)`;
          }
        }
      } else if (i === 4) {
        if (seg >= 3.0) {
          visible = true;
          if (seg < 4.0) {
            const u = seg - 3.0;
            const edge = Math.max(0, 50 - u * 50);
            clip = `inset(0 ${edge.toFixed(2)}% 0 ${edge.toFixed(2)}%)`;
          }
        }
      }
      sc.style.visibility = visible ? 'visible' : 'hidden';
      sc.style.clipPath = clip;
      sc.style.pointerEvents = (i === nearest) ? 'auto' : 'none';
    });

    beats.forEach((b, i) => {
      const dist = Math.abs(seg - i);
      const op = Math.max(0, Math.min(1, 1 - dist * 2.6));
      b.style.opacity = op.toFixed(3);
      b.style.pointerEvents = op > 0.55 ? 'auto' : 'none';
    });

    // T12 vertical fabric column wipe right -> left
    if (seg > 0.01 && seg < 0.99) {
      t12.style.visibility = 'visible';
      const tx = 50 - seg * 100;
      t12.style.transform = `translate3d(${tx.toFixed(2)}vw, 0, 0)`;
    } else {
      t12.style.visibility = 'hidden';
    }

    // T23 IP67 valve iris rotate & scale
    if (seg > 1.01 && seg < 1.99) {
      const u = seg - 1.0;
      const sc = 0.22 + u * 2.15;
      const rot = u * 135;
      const op = u < 0.14 ? u / 0.14 : (u > 0.84 ? (1 - u) / 0.16 : 1);
      t23.style.visibility = 'visible';
      t23.style.opacity = op.toFixed(3);
      t23.style.transform = `scale(${sc.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    } else {
      t23.style.visibility = 'hidden';
    }

    // T34 HF-welded PVC + blue-taped PPE seam wipe left -> right
    if (seg > 2.01 && seg < 2.99) {
      const u = seg - 2.0;
      t34.style.visibility = 'visible';
      const tx = -50 + u * 100;
      t34.style.transform = `translate3d(${tx.toFixed(2)}vw, 0, 0)`;
    } else {
      t34.style.visibility = 'hidden';
    }

    // T45 40HQ container double doors parting from exact center
    if (seg > 3.01 && seg < 3.99) {
      const u = seg - 3.0;
      t45.style.visibility = 'visible';
      const shift = u * 100;
      doorL.style.transform = `translate3d(${(-shift).toFixed(2)}%, 0, 0)`;
      doorR.style.transform = `translate3d(${shift.toFixed(2)}%, 0, 0)`;
    } else {
      t45.style.visibility = 'hidden';
    }
  }

  function tickParallax() {
    const rest = !isFinePointer || anyDialogOpen || currentP > 0.02;
    const tx = rest ? 0 : pointerX;
    const ty = rest ? 0 : pointerY;
    curPX += (tx - curPX) * 0.06;
    curPY += (ty - curPY) * 0.06;

    if (Math.abs(curPX) < 0.002 && Math.abs(curPY) < 0.002) {
      curPX = 0; curPY = 0;
      coverTitle.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
      s1Mid.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
      s1Near.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
    } else {
      coverTitle.style.transform = `translate3d(${(curPX * 1.8).toFixed(2)}px, ${(curPY * 0.8).toFixed(2)}px, 0)`;
      s1Mid.style.transform = `translate3d(${(curPX * 2.5).toFixed(2)}px, ${(curPY * 1.0).toFixed(2)}px, 0)`;
      s1Near.style.transform = `translate3d(${(curPX * 5.0).toFixed(2)}px, ${(curPY * 2.0).toFixed(2)}px, 0)`;
    }
    requestAnimationFrame(tickParallax);
  }
  requestAnimationFrame(tickParallax);

  if (isFinePointer) {
    window.addEventListener('pointermove', (e) => {
      if (anyDialogOpen) return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    }, { passive: true });
    document.addEventListener('mouseleave', () => { pointerX = 0; pointerY = 0; });
  }

  window.addEventListener('wheel', (e) => {
    if (anyDialogOpen) return;
    if (Math.abs(e.deltaY) < 6) return;
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 520;
    const dir = e.deltaY > 0 ? 1 : -1;
    goToChapter(activeChapter + dir);
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (anyDialogOpen) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      goToChapter(activeChapter + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToChapter(activeChapter - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToChapter(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToChapter(4);
    }
  });

  window.addEventListener('scroll', () => {
    if (anyDialogOpen || animId) return;
    const p = Math.max(0, Math.min(1, window.scrollY / maxScrollY()));
    currentP = p;
    activeChapter = Math.round(p * 4);
    renderStage(currentP);
    if (isMobilePortrait()) {
      clearTimeout(mobileSnapTimer);
      mobileSnapTimer = setTimeout(() => goToChapter(Math.round(currentP * 4)), 140);
    }
  }, { passive: true });

  window.addEventListener('touchstart', (e) => {
    if (anyDialogOpen || !e.touches.length) return;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchend', (e) => {
    if (anyDialogOpen || !e.changedTouches.length) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 42) goToChapter(activeChapter + (dy > 0 ? 1 : -1));
  }, { passive: true });

  dots.forEach(d => d.addEventListener('click', () => goToChapter(Number(d.dataset.chapter))));
  document.querySelectorAll('[data-next-chapter]').forEach(btn => {
    btn.addEventListener('click', () => goToChapter(Number(btn.dataset.nextChapter)));
  });
  document.getElementById('brandHome').addEventListener('click', (e) => {
    e.preventDefault();
    goToChapter(0);
  });

  // Dialog management
  const dialogs = Array.from(document.querySelectorAll('dialog.workbench-dialog'));
  function updateDialogLock() {
    anyDialogOpen = dialogs.some(d => d.open);
    document.documentElement.style.overflow = anyDialogOpen ? 'hidden' : '';
    document.body.style.overflow = anyDialogOpen ? 'hidden' : '';
    document.documentElement.classList.toggle('modal-open', anyDialogOpen);
    document.body.classList.toggle('modal-open', anyDialogOpen);
    if (anyDialogOpen) { pointerX = 0; pointerY = 0; }
  }
  updateDialogLock();
  window.addEventListener('load', () => setTimeout(updateDialogLock, 180), { once: true });
  document.querySelectorAll('[data-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      const dlg = document.getElementById(btn.dataset.open);
      if (dlg && !dlg.open) {
        dlg.showModal();
        updateDialogLock();
        renderAllData();
      }
    });
  });
  dialogs.forEach(dlg => {
    dlg.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => dlg.close()));
    let _od = false;
    const _out = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
    dlg.addEventListener('pointerdown', (e) => { _od = (e.target === dlg) && _out(e); });
    dlg.addEventListener('pointerup', (e) => { if (_od && e.target === dlg && _out(e)) dlg.close(); _od = false; });
    dlg.addEventListener('close', updateDialogLock);
  });
  document.getElementById('jumpToBom').addEventListener('click', () => {
    document.getElementById('dlgCatalog').close();
    document.getElementById('dlgBom').showModal();
    updateDialogLock();
    renderAllData();
  });

  // Packing mode & presets
  document.querySelectorAll('.mbtn[data-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('.mbtn[data-mode]').forEach(b => b.classList.toggle('active', b.dataset.mode === state.mode));
      renderAllData();
    });
  });
  document.querySelectorAll('#catFilters .fpill').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.cat;
      document.querySelectorAll('#catFilters .fpill').forEach(b => b.classList.toggle('active', b === btn));
      renderSkuTable();
    });
  });
  document.getElementById('skuSearch').addEventListener('input', (e) => {
    state.search = e.target.value.trim().toLowerCase();
    renderSkuTable();
  });
  document.querySelectorAll('[data-preset]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = PRESETS[btn.dataset.preset] || {};
      SKUS.forEach(s => { state.qty[s.id] = p[s.id] || 0; });
      renderAllData();
    });
  });
  ['rfqBuyer', 'rfqPort', 'rfqTerms', 'rfqNotes'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderBomAndRfq);
  });

  const COMPRESSIBLE_IDS = new Set(['WF05-FA72', 'WF05-FA4P', 'WF05-FL30', 'WF05-FL20', 'WF05-TR25', 'WF05-IG45', 'WF05-CV65', 'WF05-FFP3', 'WF05-SB20']);
  function skuCbmFactor(s) { return (state.mode === 'vacuum' && COMPRESSIBLE_IDS.has(s.id)) ? 0.82 : 1.00; }
  function cbmFactor() { return state.mode === 'vacuum' ? 0.82 : 1.00; }

  function calcTotals() {
    let ctns = 0, units = 0, cbm = 0, kg = 0;
    SKUS.forEach(s => {
      const q = state.qty[s.id] || 0;
      if (q > 0) {
        ctns += q;
        units += q * s.pack;
        cbm += q * s.cbm * skuCbmFactor(s);
        kg += q * s.gw;
      }
    });
    return { ctns, units, cbm, kg, mt: kg / 1000 };
  }

  function renderSkuTable() {
    const tbody = document.getElementById('skuTableBody');
    const f = cbmFactor();
    const filtered = SKUS.filter(s => {
      if (state.cat !== 'ALL' && s.cat !== state.cat) return false;
      if (state.search) {
        const hay = `${s.id} ${s.cat} ${s.name} ${s.spec}`.toLowerCase();
        if (!hay.includes(state.search)) return false;
      }
      return true;
    });
    tbody.innerHTML = filtered.map(s => {
      const q = state.qty[s.id] || 0;
      const effCbm = (s.cbm * skuCbmFactor(s)).toFixed(3);
      return `<tr>
        <th scope="row"><code>${s.id}</code></th>
        <td><strong>${s.name}</strong><div class="sku-sub">${s.spec}</div></td>
        <td>${s.pack.toLocaleString()} ${s.unit}</td>
        <td>${effCbm} m3 / ${s.gw.toFixed(1)} kg</td>
        <td>${s.moq} ctns</td>
        <td>
          <div class="qty-ctrl">
            <button type="button" data-step="-10" data-sku="${s.id}" aria-label="Decrease ${s.id} cartons">-</button>
            <input type="number" min="0" step="1" value="${q}" data-qty="${s.id}" aria-label="Cartons for ${s.id}" />
            <button type="button" data-step="10" data-sku="${s.id}" aria-label="Increase ${s.id} cartons">+</button>
          </div>
        </td>
      </tr>`;
    }).join('');

    tbody.querySelectorAll('[data-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.sku;
        const delta = Number(btn.dataset.step);
        state.qty[id] = Math.max(0, (state.qty[id] || 0) + delta);
        renderAllData();
      });
    });
    tbody.querySelectorAll('[data-qty]').forEach(inp => {
      inp.addEventListener('change', () => {
        const id = inp.dataset.qty;
        state.qty[id] = Math.max(0, parseInt(inp.value, 10) || 0);
        renderAllData();
      });
    });
  }

  function renderBomAndRfq() {
    const t = calcTotals();
    document.getElementById('navCtnCount').textContent = t.ctns.toLocaleString();
    document.getElementById('mobCtnCount').textContent = t.ctns.toLocaleString();
    document.getElementById('catSummaryCtns').textContent = t.ctns.toLocaleString();
    document.getElementById('catSummaryCbm').textContent = t.cbm.toFixed(2);
    document.getElementById('catSummaryKg').textContent = Math.round(t.kg).toLocaleString();

    document.getElementById('bomCtns').textContent = t.ctns.toLocaleString();
    document.getElementById('bomUnits').textContent = t.units.toLocaleString();
    document.getElementById('bomCbm').textContent = t.cbm.toFixed(2);
    document.getElementById('bomMt').textContent = t.mt.toFixed(2);

    const p20 = Math.round((t.cbm / 28.0) * 100);
    const p40 = Math.round((t.cbm / 58.0) * 100);
    const pHq = Math.round((t.cbm / 68.0) * 100);
    document.getElementById('fill20Txt').textContent = p20 + '%';
    document.getElementById('fill40Txt').textContent = p40 + '%';
    document.getElementById('fillHqTxt').textContent = pHq + '%';
    document.getElementById('fill20Bar').style.width = Math.min(100, p20) + '%';
    document.getElementById('fill40Bar').style.width = Math.min(100, p40) + '%';
    document.getElementById('fillHqBar').style.width = Math.min(100, pHq) + '%';

    const f = cbmFactor();
    const active = SKUS.filter(s => (state.qty[s.id] || 0) > 0);
    const listEl = document.getElementById('bomSelectedList');
    listEl.innerHTML = active.length
      ? active.map(s => {
          const q = state.qty[s.id];
          return `<div class="bom-row"><span><strong>${s.id}</strong> ${s.name}</span><span>${q} ctns (${(q * s.pack).toLocaleString()} ${s.unit}) · ${(q * s.cbm * skuCbmFactor(s)).toFixed(2)} CBM</span></div>`;
        }).join('')
      : '<p class="empty-note">No cartons selected. Choose a preset above or add SKUs in the catalog.</p>';

    const buyer = document.getElementById('rfqBuyer').value.trim() || 'TBD';
    const port = document.getElementById('rfqPort').value.trim() || 'TBD';
    const terms = document.getElementById('rfqTerms').value;
    const notes = document.getElementById('rfqNotes').value.trim() || 'Standard 5-year reserve export pack';
    const modeLabel = state.mode === 'vacuum'
      ? 'Mode B: Floor-Loaded + Vacuum Bale Compression (0.82x CBM)'
      : 'Mode A: Euro/ISO ISPM-15 Palletized Rapid Unload (1.00x CBM)';

    const lines = [
      'SASUPPLY Co., Ltd. | WF-05 72H DISASTER RELIEF & MEDICAL PPE RFQ',
      'Attn: Wade Zuo (Sales Director) | WhatsApp: +86 15376737107 | Email: wade@sasupply.cn',
      'Portal: https://relief.sasupply.cn/ | Settlement: 30% Deposit / 40% AQL 2.5 QC / 30% B/L',
      '----------------------------------------------------------------',
      `Buyer / Agency  : ${buyer}`,
      `Incoterms / Port: ${terms} -> ${port}`,
      `Packing Mode    : ${modeLabel}`,
      `Custom Notes    : ${notes}`,
      '----------------------------------------------------------------',
      ...active.map((s, idx) => {
        const q = state.qty[s.id];
        return `${idx + 1}. [${s.id}] ${s.name} | ${q} ctns (${(q * s.pack).toLocaleString()} ${s.unit}) | ${(q * s.cbm * skuCbmFactor(s)).toFixed(2)} CBM | ${((q * s.gw) / 1000).toFixed(2)} MT`;
      }),
      '----------------------------------------------------------------',
      `TOTAL: ${t.units.toLocaleString()} units | ${t.ctns.toLocaleString()} cartons | ${t.cbm.toFixed(2)} CBM | ${t.mt.toFixed(2)} MT`,
      `CONTAINER FIT: 20GP ${p20}% | 40GP ${p40}% | 40HQ ${pHq}%`
    ];
    const rfqText = lines.join('\n');
    document.getElementById('rfqOutput').value = rfqText;
    document.getElementById('waRfqLink').href = 'https://wa.me/8615376737107?text=' + encodeURIComponent(rfqText);
    document.getElementById('mailRfqLink').href = 'mailto:wade@sasupply.cn?subject=' + encodeURIComponent('WF-05 72H Relief & Medical PPE RFQ (' + t.ctns + ' ctns)') + '&body=' + encodeURIComponent(rfqText);
  }

  document.getElementById('copyRfqBtn').addEventListener('click', async () => {
    const txt = document.getElementById('rfqOutput').value;
    try {
      await navigator.clipboard.writeText(txt);
      const b = document.getElementById('copyRfqBtn');
      b.textContent = 'Copied to Clipboard';
      setTimeout(() => { b.textContent = 'Copy Formatted RFQ'; }, 1600);
    } catch (_) {}
  });

  function renderAllData() {
    renderSkuTable();
    renderBomAndRfq();
  }

  renderAllData();
  renderStage(0);
})();

  function hydrateReliefEl(container) {
    if (!container) return Promise.resolve();
    const ps = [];
    container.querySelectorAll('source[data-srcset]').forEach(s => {
      s.setAttribute('srcset', s.getAttribute('data-srcset'));
      s.removeAttribute('data-srcset');
    });
    container.querySelectorAll('img[data-src]').forEach(img => {
      img.setAttribute('src', img.getAttribute('data-src'));
      img.removeAttribute('data-src');
      ps.push(new Promise(res => {
        const done = () => { if (img.decode) img.decode().then(res).catch(res); else res(); };
        if (img.complete && img.naturalWidth > 0) done();
        else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', res, { once: true }); }
      }));
    });
    return Promise.all(ps);
  }
  window.addEventListener('load', () => {
    setTimeout(async () => {
      await hydrateReliefEl(document.getElementById('trans-12'));
      await hydrateReliefEl(document.getElementById('scene-2'));
      await hydrateReliefEl(document.getElementById('trans-23'));
      await hydrateReliefEl(document.getElementById('scene-3'));
      await hydrateReliefEl(document.getElementById('trans-34'));
      await hydrateReliefEl(document.getElementById('scene-4'));
      await hydrateReliefEl(document.getElementById('trans-45'));
      await hydrateReliefEl(document.getElementById('scene-5'));
    }, 120);
  }, { once: true });

;(function(){if('onscrollend' in window){window.addEventListener('scrollend',function(){document.documentElement.dataset.scrollState='idle';},{passive:true});}})();
