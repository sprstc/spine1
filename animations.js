/**
 * Hiperrealistyczny silnik animacji studyjnych (zablokowana kamera DSLR + 60fps crossfade + HUD biomechaniczny).
 * Zsynchronizowany z timerem treningu oraz podglądem na żywo (gdy zegar jest zapauzowany).
 */

const STUDIO_ASSETS = {
  pos_90_90: {
    base: 'assets/studio/01_90_90_exhale.jpg',
    active: 'assets/studio/01_90_90_inhale.jpg',
  },
  cat_camel: {
    base: 'assets/studio/02_tabletop_neutral.jpg',
    active: 'assets/studio/02_cat_camel_cat.jpg',
    alt: 'assets/studio/02_cat_camel_camel.jpg',
  },
  mcgill_curl_up: {
    base: 'assets/studio/03_curl_up_rest.jpg',
    active: 'assets/studio/03_curl_up_lift.jpg',
  },
  side_plank: {
    base: 'assets/studio/04_side_plank_rest.jpg',
    active: 'assets/studio/04_side_plank_knees.jpg',
    alt: 'assets/studio/04_side_plank_full.jpg',
  },
  bird_dog: {
    base: 'assets/studio/02_tabletop_neutral.jpg',
    active: 'assets/studio/05_bird_dog_extend.jpg',
  },
  open_book: {
    base: 'assets/studio/06_open_book_closed.jpg',
    active: 'assets/studio/06_open_book_open.jpg',
  },
  hip_flexor: {
    base: 'assets/studio/07_hip_flexor_start.jpg',
    active: 'assets/studio/07_hip_flexor_stretch.jpg',
  },
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t) {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeHoldFactor(phase, elapsed, duration) {
  if (phase !== 'work') return 0;
  const rampIn = Math.min(1.15, duration * 0.25);
  const rampOut = Math.min(0.85, duration * 0.2);
  if (elapsed < rampIn) return easeInOutCubic(elapsed / rampIn);
  if (elapsed > duration - rampOut) return easeInOutCubic((duration - elapsed) / rampOut);
  return 1;
}

/**
 * Oblicza wagi warstw klatek studyjnych, lustrzane odbicie, tekst HUD oraz nakładkę biomechaniczną.
 */
function computeFrameState(state) {
  const id = state.exerciseId;
  const isPreview = !state.running;
  const wall = state.wallTime || 0;

  let activeOpacity = 0;
  let altOpacity = 0;
  let mirror = false;
  let cue = 'GOTOWY DO STARTU';
  let cueColor = '#0D9488';
  let meterPct = 0;
  let hudSvg = '';

  const previewWave = easeInOutCubic((Math.sin(wall * 1.15 - Math.PI / 2) + 1) * 0.5);

  if (id === 'pos_90_90') {
    let breath = previewWave;
    if (!isPreview && state.phase === 'work') {
      const cycle = state.totalElapsed % 10;
      if (cycle < 4) {
        breath = easeInOutCubic(cycle / 4);
        cue = `WDECH NOSEM (${Math.ceil(4 - cycle)} s)`;
        cueColor = '#0D9488';
      } else {
        breath = 1 - easeInOutCubic((cycle - 4) / 6);
        cue = `DŁUGI WYDECH USTAMI (${Math.ceil(10 - cycle)} s)`;
        cueColor = '#10B981';
      }
    } else {
      cue = isPreview ? 'PODGLĄD • ODDECH PRZEPONOWY 360°' : 'POŁÓŻ ŁYDKI NA KRZEŚLE';
      cueColor = '#0D9488';
    }
    activeOpacity = breath;
    meterPct = breath * 100;

    const r = 46 + breath * 36;
    hudSvg = `
      <circle cx="515" cy="495" r="${r.toFixed(1)}" fill="rgba(16,185,129,${(0.12 + breath * 0.16).toFixed(3)})" stroke="#10B981" stroke-width="2.5" stroke-dasharray="8 7" opacity="0.85" />
      <circle cx="515" cy="495" r="${(r * 0.58).toFixed(1)}" fill="none" stroke="#14B8A6" stroke-width="2" opacity="${(0.35 + breath * 0.55).toFixed(2)}" />
      <g stroke="#10B981" stroke-width="3.5" fill="none" stroke-linecap="round" opacity="${(0.3 + breath * 0.7).toFixed(2)}">
        <path d="M 515,${(436 - breath * 12).toFixed(1)} L 515,${(398 - breath * 26).toFixed(1)}" />
        <path d="M 505,${(408 - breath * 26).toFixed(1)} L 515,${(398 - breath * 26).toFixed(1)} L 525,${(408 - breath * 26).toFixed(1)}" />
      </g>
    `;
  } else if (id === 'cat_camel') {
    // wave: +1 = delikatny koci grzbiet, -1 = delikatny wielbłąd
    let wave = Math.sin(wall * 0.95);
    if (!isPreview && state.phase === 'work') {
      const cycle = state.elapsedInStep % 8;
      if (cycle < 4) {
        wave = -1 + 2 * easeInOutCubic(cycle / 4);
        cue = 'WYDECH — DELIKATNIE W GÓRĘ (35%)';
        cueColor = '#10B981';
      } else {
        wave = 1 - 2 * easeInOutCubic((cycle - 4) / 4);
        cue = 'WDECH — ŁAGODNY POWRÓT DO NEUTRALU';
        cueColor = '#0D9488';
      }
    } else {
      cue = isPreview ? 'PODGLĄD • PŁYNNY MAŁY ZAKRES' : 'KLĘK PODPARTY — PRZYGOTUJ SIĘ';
      cueColor = '#0D9488';
    }

    activeOpacity = wave > 0 ? wave : 0; // cat
    altOpacity = wave < 0 ? -wave : 0;   // camel
    meterPct = ((wave + 1) / 2) * 100;

    const midY = 238 - wave * 34;
    hudSvg = `
      <path d="M 498,274 Q 670,${midY.toFixed(1)} 825,212" fill="none" stroke="#10B981" stroke-width="4" stroke-dasharray="11 9" stroke-linecap="round" opacity="0.88" />
      ${wave > 0.15 ? `
        <g stroke="#10B981" stroke-width="4" fill="none" stroke-linecap="round" opacity="${clamp(wave, 0, 1).toFixed(2)}">
          <path d="M 656,192 L 656,144 M 644,156 L 656,144 L 668,156" />
        </g>
      ` : wave < -0.15 ? `
        <g stroke="#14B8A6" stroke-width="4" fill="none" stroke-linecap="round" opacity="${clamp(-wave, 0, 1).toFixed(2)}">
          <path d="M 656,154 L 656,202 M 644,190 L 656,202 L 668,190" />
        </g>
      ` : ''}
    `;
  } else if (id === 'mcgill_curl_up') {
    const hold = isPreview ? previewWave : computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
    mirror = state.side === 'right';
    activeOpacity = hold;
    meterPct = hold * 100;

    if (isPreview) {
      cue = 'PODGLĄD • UNIEŚ GŁOWĘ I ŁOPATKI 2–3 CM';
      cueColor = '#10B981';
    } else if (state.phase === 'work') {
      cue = 'UTRZYMAJ — SZYJA SZTYWNA, DŁONIE POD LĘDŹWIAMI';
      cueColor = '#10B981';
    } else if (state.phase === 'rest') {
      cue = 'OPUŚĆ GŁOWĘ I ROZLUŹNIJ';
      cueColor = '#0D9488';
    } else {
      cue = 'POŁÓŻ DŁONIE PŁASKO POD LĘDŹWIAMI';
      cueColor = '#64748B';
    }

    const lineY = 426 - hold * 44;
    hudSvg = `
      <line x1="150" y1="${lineY.toFixed(1)}" x2="430" y2="${lineY.toFixed(1)}" stroke="#10B981" stroke-width="3.5" stroke-dasharray="10 8" opacity="${(0.45 + hold * 0.55).toFixed(2)}" />
      <circle cx="490" cy="480" r="${(38 + hold * 12).toFixed(1)}" fill="rgba(16,185,129,${(hold * 0.24).toFixed(3)})" />
      <g stroke="#10B981" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(0.25 + hold * 0.75).toFixed(2)}">
        <path d="M 225,576 L 225,${(564 - hold * 38).toFixed(1)}" />
        <path d="M 214,${(574 - hold * 38).toFixed(1)} L 225,${(564 - hold * 38).toFixed(1)} L 236,${(574 - hold * 38).toFixed(1)}" />
      </g>
    `;
  } else if (id === 'side_plank') {
    const hold = isPreview ? previewWave : computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
    const fullMode = state.sidePlankMode === 'full';
    mirror = state.side === 'right';
    if (fullMode) {
      altOpacity = hold;
    } else {
      activeOpacity = hold;
    }
    meterPct = hold * 100;

    const sideLabel = mirror ? 'PRAWA STRONA' : 'LEWA STRONA';
    if (isPreview) {
      cue = `PODGLĄD • DESKA BOKIEM (${fullMode ? 'PEŁNA' : 'NA KOLANACH'})`;
      cueColor = '#10B981';
    } else if (state.phase === 'work') {
      cue = `BIODRA W GÓRĘ — JEDNA LINIA (${sideLabel})`;
      cueColor = '#10B981';
    } else if (state.phase === 'switch') {
      cue = 'ZMIEŃ STRONĘ NA MACIE';
      cueColor = '#F59E0B';
    } else {
      cue = state.phase === 'rest' ? 'OPUŚĆ BIODRA I ROZLUŹNIJ' : `PRZYGOTUJ SIĘ (${sideLabel})`;
      cueColor = '#0D9488';
    }

    const endX = fullMode ? 1085 : 865;
    const endY = fullMode ? 578 : 570;
    const startY = 266 - hold * 22;
    hudSvg = `
      <line x1="315" y1="${startY.toFixed(1)}" x2="${endX}" y2="${endY}" stroke="#10B981" stroke-width="4" stroke-dasharray="12 9" opacity="${(0.3 + hold * 0.7).toFixed(2)}" />
      <g stroke="#10B981" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(0.25 + hold * 0.75).toFixed(2)}">
        <path d="M 650,612 L 650,${(592 - hold * 58).toFixed(1)}" />
        <path d="M 638,${(604 - hold * 58).toFixed(1)} L 650,${(592 - hold * 58).toFixed(1)} L 662,${(604 - hold * 58).toFixed(1)}" />
      </g>
    `;
  } else if (id === 'bird_dog') {
    const hold = isPreview ? previewWave : computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
    mirror = state.side === 'right';
    activeOpacity = hold;
    meterPct = hold * 100;

    if (isPreview) {
      cue = 'PODGLĄD • PRZECIWNA RĘKA I NOGA POZIOMO';
      cueColor = '#10B981';
    } else if (state.phase === 'work') {
      cue = mirror
        ? 'PRAWA RĘKA W PRZÓD + LEWA PIĘTA W TYŁ'
        : 'LEWA RĘKA W PRZÓD + PRAWA PIĘTA W TYŁ';
      cueColor = '#10B981';
    } else if (state.phase === 'switch') {
      cue = 'ZMIANA PRZEKĄTNEJ';
      cueColor = '#F59E0B';
    } else {
      cue = state.phase === 'rest' ? 'WRÓĆ KONTROLOWANIE POD TUŁÓW' : 'KLĘK PODPARTY — PLECY PŁASKO';
      cueColor = '#0D9488';
    }

    hudSvg = `
      <line x1="120" y1="260" x2="1120" y2="260" stroke="#10B981" stroke-width="3.5" stroke-dasharray="12 9" opacity="${(0.28 + hold * 0.72).toFixed(2)}" />
      <g stroke="#14B8A6" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(hold * 0.95).toFixed(2)}">
        <path d="M 215,392 L 125,392" />
        <path d="M 140,380 L 125,392 L 140,404" />
      </g>
    `;
  } else if (id === 'open_book') {
    mirror = state.side === 'right';
    let open = previewWave;
    if (!isPreview && state.phase === 'work') {
      const cycle = state.elapsedInStep % 9;
      if (cycle < 4) {
        open = easeInOutCubic(cycle / 4);
        cue = 'WYDECH — OTWIERAJ KLATKĘ (KOLANO STOI!)';
        cueColor = '#10B981';
      } else if (cycle < 6) {
        open = 1;
        cue = 'WDECH W OTWARCIU — ŻEBRA LUŹNO';
        cueColor = '#0D9488';
      } else {
        open = 1 - easeInOutCubic((cycle - 6) / 3);
        cue = 'POWOLNY POWRÓT';
        cueColor = '#0D9488';
      }
    } else if (!isPreview && state.phase === 'switch') {
      open = 0;
      cue = 'ZMIEŃ BOK — PRZEŁÓŻ WAŁEK';
      cueColor = '#F59E0B';
    } else {
      cue = isPreview ? 'PODGLĄD • OTWIERANIE KLATKI (KOLANO ZABLOKOWANE)' : 'ZABLOKUJ GÓRNE KOLANO NA WAŁKU';
      cueColor = '#0D9488';
    }
    activeOpacity = open;
    meterPct = open * 100;

    hudSvg = `
      <circle cx="605" cy="462" r="44" fill="rgba(16,185,129,0.2)" stroke="#10B981" stroke-width="3.5" />
      <g transform="translate(592, 444)">
        <rect x="0" y="13" width="26" height="20" rx="4" fill="#10B981" />
        <path d="M 6,13 V 8 A 7,7 0 0 1 20,8 V 13" fill="none" stroke="#10B981" stroke-width="3.5" />
        <circle cx="13" cy="23" r="2.6" fill="#FFFFFF" />
      </g>
      <path d="M 325,445 C 365,205 605,125 765,165" fill="none" stroke="#14B8A6" stroke-width="3.5" stroke-dasharray="10 8" opacity="${(0.35 + open * 0.65).toFixed(2)}" />
      <path d="M 748,150 L 768,166 L 745,174" fill="none" stroke="#14B8A6" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="${(0.35 + open * 0.65).toFixed(2)}" />
    `;
  } else if (id === 'hip_flexor') {
    mirror = state.side === 'right';
    const hold = isPreview ? previewWave : computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
    activeOpacity = hold;
    meterPct = hold * 100;

    const sideLabel = mirror ? 'PRAWE BIODRO' : 'LEWE BIODRO';
    if (isPreview) {
      cue = 'PODGLĄD • NAPNIJ POŚLADEK I LEKKO W PRZÓD';
      cueColor = '#10B981';
    } else if (state.phase === 'work') {
      cue = `POŚLADEK NAPIĘTY — TUŁÓW PIONOWO (${sideLabel})`;
      cueColor = '#10B981';
    } else if (state.phase === 'switch') {
      cue = 'ZMIEŃ NOGĘ KLĘCZĄCĄ';
      cueColor = '#F59E0B';
    } else {
      cue = `KLĘK JEDNONÓŻ (${sideLabel})`;
      cueColor = '#0D9488';
    }

    const axisX = 626 + hold * 16;
    hudSvg = `
      <line x1="${axisX.toFixed(1)}" y1="44" x2="${axisX.toFixed(1)}" y2="625" stroke="#10B981" stroke-width="3.5" stroke-dasharray="12 9" opacity="0.85" />
      <circle cx="${(axisX - 24).toFixed(1)}" cy="422" r="36" fill="rgba(16,185,129,${(0.12 + hold * 0.24).toFixed(3)})" />
      <g stroke="#14B8A6" stroke-width="4" fill="none" stroke-linecap="round" opacity="${(0.35 + hold * 0.65).toFixed(2)}">
        <path d="M ${(axisX + 60).toFixed(1)},360 L ${(axisX + 128).toFixed(1)},360" />
        <path d="M ${(axisX + 114).toFixed(1)},348 L ${(axisX + 128).toFixed(1)},360 L ${(axisX + 114).toFixed(1)},372" />
      </g>
    `;
  }

  return { activeOpacity, altOpacity, mirror, cue, cueColor, meterPct, hudSvg };
}

window.ExerciseAnimator = class ExerciseAnimator {
  constructor(stageElement) {
    this.stage = stageElement;
    this.rafId = null;
    this.stateProvider = null;
    this.currentExId = null;
    this.showHud = true;
    this.initStage();
    this.preloadAll();
  }

  initStage() {
    this.stage.innerHTML = `
      <div class="studio-viewport">
        <img class="studio-frame studio-base" alt="Pozycja bazowa ćwiczenia" decoding="async" />
        <img class="studio-frame studio-active" alt="Pozycja aktywna ćwiczenia" decoding="async" />
        <img class="studio-frame studio-alt" alt="Wariant pozycji ćwiczenia" decoding="async" />
        <svg class="studio-hud" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>
      </div>
      <div class="studio-pill">
        <span class="studio-pill-dot"></span>
        <span class="studio-pill-text">GOTOWY</span>
      </div>
      <div class="studio-motion-bar">
        <div class="studio-motion-fill"></div>
      </div>
    `;

    this.viewport = this.stage.querySelector('.studio-viewport');
    this.imgBase = this.stage.querySelector('.studio-base');
    this.imgActive = this.stage.querySelector('.studio-active');
    this.imgAlt = this.stage.querySelector('.studio-alt');
    this.hud = this.stage.querySelector('.studio-hud');
    this.pillDot = this.stage.querySelector('.studio-pill-dot');
    this.pillText = this.stage.querySelector('.studio-pill-text');
    this.motionFill = this.stage.querySelector('.studio-motion-fill');
  }

  preloadAll() {
    if (typeof Image === 'undefined') return;
    const seen = new Set();
    Object.values(STUDIO_ASSETS).forEach((entry) => {
      [entry.base, entry.active, entry.alt].forEach((src) => {
        if (src && !seen.has(src)) {
          seen.add(src);
          const img = new Image();
          img.src = src;
        }
      });
    });
  }

  setHudVisible(visible) {
    this.showHud = visible;
    if (this.hud) {
      this.hud.style.display = visible ? 'block' : 'none';
    }
  }

  start(stateProvider) {
    this.stateProvider = stateProvider;
    const loop = (now) => {
      if (this.stateProvider) {
        this.render(this.stateProvider(now / 1000));
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  render(state) {
    const assets = STUDIO_ASSETS[state.exerciseId] || STUDIO_ASSETS.pos_90_90;

    // Podmień klatki tylko przy zmianie ćwiczenia (zero migotania!)
    if (this.currentExId !== state.exerciseId) {
      this.currentExId = state.exerciseId;
      this.imgBase.src = assets.base;
      this.imgActive.src = assets.active;
      if (assets.alt) {
        this.imgAlt.src = assets.alt;
        this.imgAlt.style.display = 'block';
      } else {
        this.imgAlt.style.display = 'none';
      }
    }

    const frame = computeFrameState(state);

    // Płynne przenikanie warstw ze zablokowanej kamery studyjnej
    this.imgActive.style.opacity = frame.activeOpacity.toFixed(3);
    if (assets.alt) {
      this.imgAlt.style.opacity = frame.altOpacity.toFixed(3);
    }

    // Automatyczne odbicie lustrzane dla lewej/prawej strony
    this.viewport.style.transform = frame.mirror ? 'scaleX(-1)' : 'none';

    // Nakładka biomechaniczna HUD (skalowana i odbijana razem z postacią!)
    if (this.showHud && this.hud) {
      this.hud.innerHTML = frame.hudSvg;
    }

    // Kapsułka statusu i pasek płynności ruchu
    this.pillDot.style.background = frame.cueColor;
    this.pillText.textContent = frame.cue;
    this.motionFill.style.width = `${clamp(frame.meterPct, 0, 100).toFixed(1)}%`;
    this.motionFill.style.background = frame.cueColor;
  }
};
