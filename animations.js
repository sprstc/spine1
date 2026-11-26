/**
 * Silnik 60fps anatomicznych animacji SVG dla 7 ćwiczeń Fazy 1
 * Zsynchronizowany z timerem treningu (przygotowanie / napięcie / rozluźnienie / oddech).
 */

const PALETTE = {
  skin: '#F2C9AC',
  skinDark: '#DFB090',
  hair: '#1E293B',
  shirt: '#475569',
  shirtDark: '#334155',
  shorts: '#1E293B',
  shortsDark: '#0F172A',
  outline: '#0F172A',
  mat: '#99D5C9',
  matEdge: '#5BA99A',
  accent: '#10B981',
  teal: '#0D9488',
  amber: '#F59E0B',
  towel: '#FFFFFF',
  towelStroke: '#CBD5E1',
  wood: '#DFC3A0',
  woodDark: '#C5A27B',
  roller: '#CBD5E1',
  rollerDark: '#94A3B8',
};

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOutCubic(t) {
  t = clamp(t, 0, 1);
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Oblicza płynny współczynnik aktywności (0 = spoczynek, 1 = pełne napięcie/pozycja docelowa)
 * na podstawie fazy i czasu trwania kroku, z płynnym wejściem i zejściem.
 */
function computeHoldFactor(phase, elapsed, duration) {
  if (phase !== 'work') return 0;
  const rampIn = Math.min(0.9, duration * 0.25);
  const rampOut = Math.min(0.7, duration * 0.2);
  if (elapsed < rampIn) {
    return easeInOutCubic(elapsed / rampIn);
  }
  if (elapsed > duration - rampOut) {
    return easeInOutCubic((duration - elapsed) / rampOut);
  }
  return 1;
}

/**
 * Rysuje czysty element SVG glow (mięsień/strefa aktywna).
 */
function glowCircle(cx, cy, r, color = PALETTE.accent, opacity = 0.35) {
  return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" opacity="${opacity.toFixed(3)}" filter="url(#softGlow)" />`;
}

/**
 * Rysuje prostą, czytelną kapsułkę statusu ruchu w lewym górnym rogu sceny SVG.
 */
function stageBadge(text, color = '#0F766E') {
  if (!text) return '';
  const width = Math.max(124, text.length * 8.4 + 28);
  return `
    <g transform="translate(20, 20)">
      <rect x="0" y="0" width="${width}" height="32" rx="16" fill="${color}" opacity="0.13" />
      <rect x="0.75" y="0.75" width="${width - 1.5}" height="30.5" rx="15.25" fill="none" stroke="${color}" stroke-width="1.5" opacity="0.45" />
      <circle cx="16" cy="16" r="4.5" fill="${color}" />
      <text x="29" y="21" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="${color}" letter-spacing="0.02em">${text}</text>
    </g>
  `;
}

/**
 * 1. POZYCJA 90/90 + ODDECH PRZEPONOWY 360°
 * Cykl 10 s: 0–4 s WDECH (ekspansja żeber), 4–10 s WYDECH (rozluźnienie i dekompresja)
 */
function renderPos9090(state) {
  const cycle = state.totalElapsed % 10;
  let breath = 0; // 0 = wydech, 1 = pełny wdech
  let cue = 'SPOKOJNY ODDECH 360°';
  let cueColor = '#0D9488';

  if (state.phase === 'work') {
    if (cycle < 4) {
      breath = easeInOutCubic(cycle / 4);
      cue = `WDECH NOSEM (${Math.ceil(4 - cycle)} s)`;
      cueColor = '#0D9488';
    } else {
      breath = 1 - easeInOutCubic((cycle - 4) / 6);
      cue = `DŁUGI WYDECH (${Math.ceil(10 - cycle)} s)`;
      cueColor = '#10B981';
    }
  } else {
    // Subtelny oddech w spoczynku/przygotowaniu
    breath = (Math.sin(state.wallTime * 1.1) + 1) * 0.25;
    cue = state.phase === 'prep' ? 'POŁÓŻ ŁYDKI NA KRZEŚLE' : 'POZYCJA ODCIĄŻAJĄCA 90/90';
  }

  const chestLift = breath * 9;
  const bellyLift = breath * 11;
  const arrowDist = 6 + breath * 16;
  const glowOp = 0.18 + (1 - breath) * 0.24;

  return `
    <!-- Mata -->
    <rect x="40" y="302" width="520" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Minimalistyczne krzesło / podwyższenie pod łydki -->
    <g>
      <polygon points="445,212 462,318 480,318 468,212" fill="${PALETTE.woodDark}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <polygon points="562,212 574,318 594,318 584,212" fill="${PALETTE.woodDark}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <rect x="430" y="198" width="178" height="18" rx="5" fill="${PALETTE.wood}" stroke="${PALETTE.outline}" stroke-width="2.4" />
    </g>

    <!-- Cienki zwinięty ręcznik pod lędźwiami -->
    <g transform="translate(274, 290)">
      <ellipse cx="0" cy="0" rx="20" ry="11" fill="${PALETTE.towel}" stroke="${PALETTE.outline}" stroke-width="2" />
      <path d="M -10,-1 C -5,-6 8,-6 10,0 C 11,5 -3,6 -6,2" fill="none" stroke="${PALETTE.towelStroke}" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Poświata dekompresji L4-S1 -->
    ${glowCircle(284, 276, 30, PALETTE.accent, glowOp)}

    <!-- Noga tylna (lekko przesunięta dla głębi) -->
    <path d="M 342,272 L 364,174 C 367,160 378,154 394,155 L 520,174 L 548,156 C 555,152 562,158 558,168 L 534,195 L 402,193 L 382,278 Z"
      fill="${PALETTE.skinDark}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />

    <!-- Noga przednia (kąty 90/90) -->
    <path d="M 332,276 L 354,180 C 357,166 368,160 384,162 L 512,178 L 540,160 C 547,156 555,163 551,173 L 526,200 L 392,198 L 372,286 Z"
      fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Spodenki / miednica -->
    <path d="M 304,252 C 325,244 352,248 378,255 L 388,210 L 340,202 L 312,242 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />
    <path d="M 302,250 L 376,248 C 382,282 365,302 332,302 C 308,302 298,290 302,250 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Tułów (koszulka) z żywym ruchem oddechu przeponowego -->
    <path d="M 184,274
             C 192,248 218,${(238 - chestLift).toFixed(1)} 256,${(237 - bellyLift).toFixed(1)}
             C 282,${(237 - bellyLift * 0.9).toFixed(1)} 300,248 308,252
             L 304,292
             C 282,284 264,284 242,294
             C 218,302 192,302 184,296 Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Ramię i dłoń spoczywająca na dolnych żebrach -->
    <path d="M 192,272 L 222,298 L 266,${(260 - bellyLift * 0.7).toFixed(1)} L 278,${(268 - bellyLift * 0.7).toFixed(1)} L 224,312 L 184,286 Z"
      fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />
    <!-- Rękaw koszulki -->
    <path d="M 186,266 L 210,278 L 198,296 L 178,284 Z"
      fill="${PALETTE.shirtDark}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />

    <!-- Szyja i głowa -->
    <path d="M 164,276 L 186,272 L 188,295 L 164,294 Z" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" />
    <g transform="translate(136, 276)">
      <!-- Czaszka / profil leżący -->
      <ellipse cx="0" cy="4" rx="28" ry="22" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <!-- Nos i profil twarzy skierowany w górę -->
      <path d="M -8,-18 L -2,-24 L 4,-17 L 12,-18 L 15,-14" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Włosy -->
      <path d="M -27,8 C -30,-10 -18,-18 -6,-16 C -16,-8 -14,12 2,20 C -10,26 -25,22 -27,8 Z"
        fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <!-- Zamknięte zrelaksowane oko -->
      <path d="M 2,-10 Q 6,-7 10,-10" fill="none" stroke="${PALETTE.outline}" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Zielona przerywana krzywa neutralnych lędźwi -->
    <path d="M 244,286 Q 274,272 308,286 Q 332,296 352,276"
      fill="none" stroke="${PALETTE.accent}" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round" />

    <!-- Znaczniki kątów 90° (biodro i kolano) -->
    <g stroke="${PALETTE.teal}" stroke-width="2.4" fill="none" opacity="0.85">
      <!-- Kolano 90° -->
      <path d="M 378,205 L 378,176 L 407,176" />
      <rect x="378" y="176" width="12" height="12" />
      <!-- Biodro 90° -->
      <path d="M 326,274 L 356,274 L 356,244" />
      <rect x="344" y="262" width="12" height="12" />
    </g>

    <!-- Strzałki oddechu przeponowego 360° -->
    <g stroke="${PALETTE.teal}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${(0.35 + breath * 0.65).toFixed(2)}">
      <!-- Góra -->
      <path d="M 252,${(226 - bellyLift).toFixed(1)} L 252,${(226 - bellyLift - arrowDist).toFixed(1)}" />
      <path d="M 246,${(232 - bellyLift - arrowDist).toFixed(1)} L 252,${(226 - bellyLift - arrowDist).toFixed(1)} L 258,${(232 - bellyLift - arrowDist).toFixed(1)}" />
      <!-- Lewy skos -->
      <path d="M 230,${(230 - chestLift).toFixed(1)} L ${(230 - arrowDist * 0.8).toFixed(1)},${(230 - chestLift - arrowDist * 0.7).toFixed(1)}" />
      <path d="M ${(229 - arrowDist * 0.8).toFixed(1)},${(238 - chestLift - arrowDist * 0.7).toFixed(1)} L ${(230 - arrowDist * 0.8).toFixed(1)},${(230 - chestLift - arrowDist * 0.7).toFixed(1)} L ${(238 - arrowDist * 0.8).toFixed(1)},${(230 - chestLift - arrowDist * 0.7).toFixed(1)}" />
      <!-- Prawy skos -->
      <path d="M 276,${(230 - bellyLift).toFixed(1)} L ${(276 + arrowDist * 0.8).toFixed(1)},${(230 - bellyLift - arrowDist * 0.7).toFixed(1)}" />
      <path d="M ${(268 + arrowDist * 0.8).toFixed(1)},${(230 - bellyLift - arrowDist * 0.7).toFixed(1)} L ${(276 + arrowDist * 0.8).toFixed(1)},${(230 - bellyLift - arrowDist * 0.7).toFixed(1)} L ${(277 + arrowDist * 0.8).toFixed(1)},${(238 - bellyLift - arrowDist * 0.7).toFixed(1)}" />
    </g>

    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 2. KOCI GRZBIET W MAŁYM ZAKRESIE (Gentle Cat–Camel)
 * Cykl 8 s: 0–4 s delikatny koci grzbiet (35% zakresu), 4–8 s płynny powrót do neutralu/lekkiego wklęśnięcia
 */
function renderCatCamel(state) {
  let wave = 0; // -1 = delikatny wielbłąd (neutral/lekki dip), +1 = delikatny koci grzbiet
  let cue = 'MAŁY, BEZBÓLOWY ZAKRES';
  let cueColor = '#0D9488';

  if (state.phase === 'work') {
    const cycle = state.elapsedInStep % 8;
    if (cycle < 4) {
      wave = lerp(-0.6, 1, easeInOutCubic(cycle / 4));
      cue = 'WYDECH — DELIKATNIE W GÓRĘ';
      cueColor = '#10B981';
    } else {
      wave = lerp(1, -0.6, easeInOutCubic((cycle - 4) / 4));
      cue = 'WDECH — POWRÓT DO NEUTRALU';
      cueColor = '#0D9488';
    }
  } else {
    wave = Math.sin(state.wallTime * 1.4) * 0.25;
    cue = 'KLĘK PODPARTY — PRZYGOTUJ SIĘ';
  }

  // Mała, kontrolowana amplituda (bez skrajnego przeprostu!)
  const midBackY = 172 - wave * 24;
  const bellyY = 216 - wave * 20;
  const headDrop = wave * 12;
  const headRot = wave * 14;
  const pelvisTilt = wave * 7;

  return `
    <!-- Mata -->
    <rect x="85" y="302" width="510" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Tylne ramię i noga (delikatnie ciemniejsze dla głębi) -->
    <path d="M 412,188 L 418,302 L 450,302" fill="none" stroke="${PALETTE.outline}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 412,188 L 418,302 L 450,302" fill="none" stroke="${PALETTE.skinDark}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />

    <path d="M 244,205 L 244,296 L 146,296" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 244,205 L 244,296 L 146,296" fill="none" stroke="${PALETTE.skinDark}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Przednia noga -->
    <path d="M 232,208 L 232,298 L 136,298 L 128,284" fill="none" stroke="${PALETTE.outline}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 232,208 L 232,298 L 136,298 L 128,284" fill="none" stroke="${PALETTE.skin}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Miednica / spodenki -->
    <path d="M 212,${(180 + pelvisTilt).toFixed(1)}
             Q 248,${(166 + pelvisTilt * 0.5).toFixed(1)} 278,180
             L 272,226
             L 210,234
             Q 200,208 212,${(180 + pelvisTilt).toFixed(1)} Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Elastyczny tułów (krzywa Beziera kręgosłupa) -->
    <path d="M 268,178
             Q 340,${midBackY.toFixed(1)} 418,176
             L 414,220
             Q 340,${bellyY.toFixed(1)} 264,222 Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Przednie ramię (pionowo pod barkiem) -->
    <path d="M 398,194 L 402,302 L 434,302" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 398,194 L 402,302 L 434,302" fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Rękaw -->
    <path d="M 384,180 L 414,182 L 412,216 L 386,214 Z" fill="${PALETTE.shirtDark}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />

    <!-- Głowa i szyja (płynne śledzenie ruchu) -->
    <g transform="translate(426, ${(190 + headDrop * 0.5).toFixed(1)}) rotate(${headRot.toFixed(1)})">
      <rect x="-6" y="-8" width="24" height="18" rx="6" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.3" />
      <circle cx="32" cy="4" r="24" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <path d="M 12,-8 C 20,-24 46,-24 54,-6 C 46,-12 24,-10 14,4 Z" fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <circle cx="44" cy="6" r="2.2" fill="${PALETTE.outline}" />
    </g>

    <!-- Zielona przerywana linia prowadząca kręgosłupa -->
    <path d="M 224,${(192 + pelvisTilt * 0.5).toFixed(1)} Q 332,${(midBackY + 12).toFixed(1)} 416,188"
      fill="none" stroke="${PALETTE.accent}" stroke-width="3.2" stroke-dasharray="7 6" stroke-linecap="round" />

    <!-- Delikatne strzałki kierunku ruchu -->
    ${wave >= 0 ? `
      <g stroke="${PALETTE.accent}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity="${(0.3 + Math.abs(wave) * 0.7).toFixed(2)}">
        <path d="M 326,144 L 326,118 M 319,125 L 326,118 L 333,125" />
        <path d="M 358,144 L 358,122 M 351,129 L 358,122 L 365,129" />
      </g>
    ` : `
      <g stroke="${PALETTE.teal}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity="${(0.3 + Math.abs(wave) * 0.7).toFixed(2)}">
        <path d="M 326,126 L 326,152 M 319,145 L 326,152 L 333,145" />
        <path d="M 358,126 L 358,152 M 351,145 L 358,152 L 365,145" />
      </g>
    `}

    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 3. ZMODYFIKOWANE SPIĘCIE McGILLA (Modified Curl-Up)
 * Jedna noga prosta, druga ugięta; dłonie płasko pod lędźwiami; minimalne uniesienie głowy i łopatek o 2-3 cm bez zginania szyi!
 */
function renderCurlUp(state) {
  const hold = computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
  const liftY = hold * 15; // subtelne uniesienie ~2-3 cm w skali
  const bentFront = state.side !== 'right';

  let cue = 'PRZYGOTUJ SIĘ — DŁONIE POD LĘDŹWIAMI';
  let cueColor = '#64748B';
  if (state.phase === 'work') {
    cue = 'UNIEŚ GŁOWĘ I ŁOPATKI 2–3 CM — SZYJA PROSTO';
    cueColor = '#10B981';
  } else if (state.phase === 'rest') {
    cue = 'ROZLUŹNIJ NA MACIE';
    cueColor = '#0D9488';
  }

  // Noga prosta vs ugięta
  const straightLeg = (fill) => `
    <path d="M 392,276 L 566,282 L 580,258 C 585,253 594,258 590,268 L 578,300 L 392,298 Z"
      fill="${fill}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />
  `;
  const bentLeg = (fill) => `
    <path d="M 378,266 L 444,200 C 452,192 464,194 468,204 L 502,298 L 526,294 C 534,293 536,302 526,304 L 484,304 L 452,226 L 398,288 Z"
      fill="${fill}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />
  `;

  return `
    <!-- Mata -->
    <rect x="44" y="302" width="592" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Noga tylna -->
    ${bentFront ? straightLeg(PALETTE.skinDark) : bentLeg(PALETTE.skinDark)}

    <!-- Noga przednia -->
    ${bentFront ? bentLeg(PALETTE.skin) : straightLeg(PALETTE.skin)}

    <!-- Miednica / spodenki (nieruchome na macie!) -->
    <path d="M 332,256 C 358,248 394,252 414,264 L 408,302 L 330,300 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Górna część tułowia, głowa i sztywna szyja unoszą się pionowo o kilka cm jako jeden blok -->
    <g transform="translate(0, ${(-liftY).toFixed(1)}) rotate(${(hold * 3.5).toFixed(2)}, 320, 290)">
      <!-- Koszulka / tułów -->
      <path d="M 192,262
               C 214,244 260,244 334,256
               L 332,296
               C 308,284 276,284 252,298
               L 192,296 Z"
        fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

      <!-- Poświata napięcia brzucha (bracing) -->
      ${glowCircle(276, 260, 28, PALETTE.accent, 0.1 + hold * 0.45)}

      <!-- Szyja sztywna i głowa patrząca prosto w sufit -->
      <rect x="166" y="270" width="28" height="22" rx="6" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" />
      <g transform="translate(142, 276)">
        <ellipse cx="0" cy="3" rx="28" ry="22" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
        <path d="M -6,-19 L 0,-25 L 6,-18 L 14,-19" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M -27,7 C -30,-12 -18,-19 -6,-16 C -16,-8 -14,12 2,20 C -10,26 -25,22 -27,7 Z"
          fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
        <circle cx="5" cy="-9" r="2.2" fill="${PALETTE.outline}" />
      </g>

      <!-- Zielona linia sztywnej szyi -->
      <line x1="106" y1="244" x2="218" y2="244" stroke="${PALETTE.accent}" stroke-width="2.8" stroke-dasharray="6 5" opacity="${(0.4 + hold * 0.6).toFixed(2)}" />
    </g>

    <!-- Ramię z dłonią płasko wsuniętą pod lędźwia (utrzymuje neutralną lordozę!) -->
    <path d="M 206,${(276 - liftY * 0.7).toFixed(1)} L 248,${(294 - liftY * 0.25).toFixed(1)} L 296,294 L 316,297 L 296,302 L 244,304 L 198,${(288 - liftY * 0.7).toFixed(1)} Z"
      fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />
    <!-- Rękaw -->
    <path d="M 192,${(268 - liftY * 0.8).toFixed(1)} L 220,${(278 - liftY * 0.7).toFixed(1)} L 210,${(298 - liftY * 0.7).toFixed(1)} L 186,${(286 - liftY * 0.8).toFixed(1)} Z"
      fill="${PALETTE.shirtDark}" stroke="${PALETTE.outline}" stroke-width="2.4" stroke-linejoin="round" />

    <!-- Zielona krzywa zachowanej lordozy nad dłonią -->
    <path d="M 262,286 Q 294,272 328,288"
      fill="none" stroke="${PALETTE.accent}" stroke-width="2.8" stroke-dasharray="5 5" stroke-linecap="round" />

    <!-- Mała strzałka minimalnego uniesienia pod szyją/łopatką -->
    <g stroke="${PALETTE.accent}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity="${(0.25 + hold * 0.75).toFixed(2)}">
      <path d="M 176,300 L 176,${(296 - liftY).toFixed(1)}" />
      <path d="M 170,${(302 - liftY).toFixed(1)} L 176,${(296 - liftY).toFixed(1)} L 182,${(302 - liftY).toFixed(1)}" />
    </g>

    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 4. DESKA BOKIEM (Side Plank na kolanach lub na prostych nogach)
 * Przedramię płasko pod barkiem, biodra unoszą się do idealnie prostej linii!
 */
function renderSidePlank(state) {
  const hold = computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
  const mirror = state.side === 'right';
  const fullLegs = state.sidePlankMode === 'full';

  // Kąt uniesienia bioder wokół punktu podparcia kolan/stóp
  const hipDrop = (1 - hold) * 42;
  const shoulderY = 178 + (1 - hold) * 14;
  const hipY = 232 + hipDrop;

  let cue = `PRZYGOTUJ SIĘ (${mirror ? 'PRAWA' : 'LEWA'} STRONA)`;
  let cueColor = '#64748B';
  if (state.phase === 'work') {
    cue = `BIODRA W GÓRĘ — JEDNA LINIA (${mirror ? 'PRAWA' : 'LEWA'})`;
    cueColor = '#10B981';
  } else if (state.phase === 'rest') {
    cue = 'OPUŚĆ BIODRA I ROZLUŹNIJ';
    cueColor = '#0D9488';
  } else if (state.phase === 'switch') {
    cue = 'ZMIEŃ STRONĘ NA MACIE';
    cueColor = '#F59E0B';
  }

  const anchorX = fullLegs ? 536 : 448;
  const anchorY = 294;

  const bodyMarkup = `
    <!-- Mata -->
    <rect x="70" y="302" width="540" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Podpierające przedramię płasko na macie, łokieć DOKŁADNIE pod barkiem -->
    <path d="M 192,${shoulderY.toFixed(1)} L 192,294 L 144,294"
      fill="none" stroke="${PALETTE.outline}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 192,${shoulderY.toFixed(1)} L 192,294 L 144,294"
      fill="none" stroke="${PALETTE.skin}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />
    <!-- Zaciśnięta dłoń -->
    <circle cx="138" cy="294" r="10" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" />

    <!-- Nogi: na kolanach (Faza 1 start) lub proste (progresja) -->
    ${fullLegs ? `
      <!-- Tylna noga prosta -->
      <path d="M 358,${(hipY + 8).toFixed(1)} L 538,292 L 560,292" fill="none" stroke="${PALETTE.outline}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 358,${(hipY + 8).toFixed(1)} L 538,292 L 560,292" fill="none" stroke="${PALETTE.skinDark}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Przednia noga prosta -->
      <path d="M 356,${(hipY - 4).toFixed(1)} L 536,282 L 558,280" fill="none" stroke="${PALETTE.outline}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 356,${(hipY - 4).toFixed(1)} L 536,282 L 558,280" fill="none" stroke="${PALETTE.skin}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />
    ` : `
      <!-- Łydki ugięte pod kątem 90° w tył za kolanami -->
      <path d="M 452,296 L 510,270 L 524,274" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 452,296 L 510,270 L 524,274" fill="none" stroke="${PALETTE.skinDark}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Uda od bioder do kolan na macie -->
      <path d="M 346,${(hipY + 4).toFixed(1)} L 450,292" fill="none" stroke="${PALETTE.outline}" stroke-width="30" stroke-linecap="round" />
      <path d="M 346,${(hipY + 4).toFixed(1)} L 450,292" fill="none" stroke="${PALETTE.skin}" stroke-width="25" stroke-linecap="round" />
      <!-- Górna łydka zgięta za kolanem -->
      <path d="M 450,284 L 502,258 L 516,262" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 450,284 L 502,258 L 516,262" fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />
    `}

    <!-- Miednica / spodenki -->
    <path d="M 314,${(hipY - 34).toFixed(1)} L 386,${(hipY - 12).toFixed(1)} L 372,${(hipY + 34).toFixed(1)} L 304,${(hipY + 14).toFixed(1)} Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Tułów (koszulka) -->
    <path d="M 206,${(shoulderY - 32).toFixed(1)}
             L 322,${(hipY - 34).toFixed(1)}
             L 308,${(hipY + 14).toFixed(1)}
             L 192,${(shoulderY + 16).toFixed(1)} Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Poświata mięśni skośnych i pośladka -->
    ${glowCircle(284, hipY + 8, 28, PALETTE.accent, 0.08 + hold * 0.45)}
    ${glowCircle(342, hipY - 14, 24, PALETTE.accent, 0.06 + hold * 0.35)}

    <!-- Górna ręka spoczywająca na przeciwnym barku -->
    <path d="M 226,${(shoulderY - 20).toFixed(1)} L 274,${(shoulderY - 8).toFixed(1)} L 218,${(shoulderY + 2).toFixed(1)}"
      fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 226,${(shoulderY - 20).toFixed(1)} L 274,${(shoulderY - 8).toFixed(1)} L 218,${(shoulderY + 2).toFixed(1)}"
      fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Głowa w linii kręgosłupa -->
    <g transform="translate(154, ${(shoulderY - 14).toFixed(1)}) rotate(${(12 + (1 - hold) * 8).toFixed(1)})">
      <circle cx="0" cy="0" r="24" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <path d="M -22,-6 C -20,-24 8,-28 20,-12 C 10,-14 -6,-14 -14,0 Z" fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <circle cx="-6" cy="-1" r="2.2" fill="${PALETTE.outline}" />
      <circle cx="7" cy="-1" r="2.2" fill="${PALETTE.outline}" />
      <path d="M -4,9 Q 1,12 6,9" fill="none" stroke="${PALETTE.outline}" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Zielona prosta linia wyrównania (głowa → biodro → kolano/kostka) -->
    <line x1="126" y1="${(shoulderY - 24).toFixed(1)}" x2="${anchorX}" y2="${anchorY}"
      stroke="${PALETTE.accent}" stroke-width="3" stroke-dasharray="7 6" opacity="${(0.25 + hold * 0.75).toFixed(2)}" />

    <!-- Strzałka uniesienia biodra -->
    <g stroke="${PALETTE.teal}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(0.25 + hold * 0.75).toFixed(2)}">
      <path d="M 294,292 L 294,${(hipY + 26).toFixed(1)}" />
      <path d="M 286,${(hipY + 34).toFixed(1)} L 294,${(hipY + 26).toFixed(1)} L 302,${(hipY + 34).toFixed(1)}" />
    </g>
  `;

  return `
    <g transform="${mirror ? 'translate(680, 0) scale(-1, 1)' : ''}">
      ${bodyMarkup}
    </g>
    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 5. PTAK–PIES (Bird-Dog) — ściśle naprzemienny (przeciwna ręka + przeciwna noga), ZERO przeprostu lędźwi!
 */
function renderBirdDog(state) {
  const hold = computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
  const isRightSide = state.side === 'right'; // left = prawa ręka + lewa noga; right = lewa ręka + prawa noga

  // Interpolacja ruchu ręki (od podparcia na macie do wyprostu w przód)
  const armEndX = lerp(246, 114, hold);
  const armEndY = lerp(298, 174, hold);

  // Interpolacja ruchu nogi (od klęku na macie do wypychania pięty poziomo w tył)
  const legKneeX = lerp(416, 496, hold);
  const legKneeY = lerp(294, 184, hold);
  const legFootX = lerp(506, 580, hold);
  const legFootY = lerp(294, 182, hold);

  let cue = `KLĘK PODPARTY — PRZYGOTUJ SIĘ`;
  let cueColor = '#64748B';
  if (state.phase === 'work') {
    cue = isRightSide
      ? 'LEWA RĘKA W PRZÓD + PRAWA PIĘTA W TYŁ'
      : 'PRAWA RĘKA W PRZÓD + LEWA PIĘTA W TYŁ';
    cueColor = '#10B981';
  } else if (state.phase === 'rest') {
    cue = 'WRÓĆ KONTROLOWANIE POD TUŁÓW';
    cueColor = '#0D9488';
  } else if (state.phase === 'switch') {
    cue = 'ZMIANA PRZEKĄTNEJ (DRUGA STRONA)';
    cueColor = '#F59E0B';
  }

  // Rysowanie kończyn w zależności od tego, która strona jest „bliższa” (foreground) a która „dalsza” (background)
  // Gdy !isRightSide: DALSZA ręka w przód + BLIŻSZA noga w tył (ściśle naprzemiennie!)
  // Gdy isRightSide: BLIŻSZA ręka w przód + DALSZA noga w tył (ściśle naprzemiennie!)
  const farArm = !isRightSide
    ? `<path d="M 252,182 L ${armEndX.toFixed(1)},${armEndY.toFixed(1)}" fill="none" stroke="${PALETTE.outline}" stroke-width="20" stroke-linecap="round" />
       <path d="M 252,182 L ${armEndX.toFixed(1)},${armEndY.toFixed(1)}" fill="none" stroke="${PALETTE.skinDark}" stroke-width="15" stroke-linecap="round" />
       <circle cx="${(armEndX - 6).toFixed(1)}" cy="${armEndY.toFixed(1)}" r="9" fill="${PALETTE.skinDark}" stroke="${PALETTE.outline}" stroke-width="2.2" />`
    : `<path d="M 254,186 L 250,298 L 222,298" fill="none" stroke="${PALETTE.outline}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 254,186 L 250,298 L 222,298" fill="none" stroke="${PALETTE.skinDark}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />`;

  const farLeg = isRightSide
    ? `<path d="M 404,192 L ${legKneeX.toFixed(1)},${legKneeY.toFixed(1)} L ${legFootX.toFixed(1)},${legFootY.toFixed(1)} L ${legFootX.toFixed(1)},${(legFootY + 20 * hold).toFixed(1)}" fill="none" stroke="${PALETTE.outline}" stroke-width="23" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 404,192 L ${legKneeX.toFixed(1)},${legKneeY.toFixed(1)} L ${legFootX.toFixed(1)},${legFootY.toFixed(1)} L ${legFootX.toFixed(1)},${(legFootY + 20 * hold).toFixed(1)}" fill="none" stroke="${PALETTE.skinDark}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />`
    : `<path d="M 404,202 L 404,296 L 494,296" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 404,202 L 404,296 L 494,296" fill="none" stroke="${PALETTE.skinDark}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />`;

  const nearArm = isRightSide
    ? `<path d="M 268,184 L ${armEndX.toFixed(1)},${armEndY.toFixed(1)}" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" />
       <path d="M 268,184 L ${armEndX.toFixed(1)},${armEndY.toFixed(1)}" fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" />
       <circle cx="${(armEndX - 6).toFixed(1)}" cy="${armEndY.toFixed(1)}" r="9.5" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.4" />`
    : `<path d="M 268,188 L 264,300 L 234,300" fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 268,188 L 264,300 L 234,300" fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" />`;

  const nearLeg = !isRightSide
    ? `<path d="M 412,190 L ${legKneeX.toFixed(1)},${legKneeY.toFixed(1)} L ${legFootX.toFixed(1)},${legFootY.toFixed(1)} L ${legFootX.toFixed(1)},${(legFootY + 22 * hold).toFixed(1)}" fill="none" stroke="${PALETTE.outline}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 412,190 L ${legKneeX.toFixed(1)},${legKneeY.toFixed(1)} L ${legFootX.toFixed(1)},${legFootY.toFixed(1)} L ${legFootX.toFixed(1)},${(legFootY + 22 * hold).toFixed(1)}" fill="none" stroke="${PALETTE.skin}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />`
    : `<path d="M 416,204 L 416,298 L 508,298" fill="none" stroke="${PALETTE.outline}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
       <path d="M 416,204 L 416,298 L 508,298" fill="none" stroke="${PALETTE.skin}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />`;

  return `
    <!-- Mata -->
    <rect x="85" y="302" width="510" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Kończyny dalsze (tło) -->
    ${farArm}
    ${farLeg}

    <!-- Idealnie płaski, neutralny tułów (ZERO zapadania lędźwi!) -->
    <path d="M 252,172 L 408,176 L 404,224 L 254,220 Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Miednica / spodenki poziomo i stabilnie -->
    <path d="M 382,174 L 444,178 L 438,226 L 382,226 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Poświata stabilizacji rdzenia i pośladka -->
    ${glowCircle(338, 212, 26, PALETTE.accent, 0.1 + hold * 0.42)}
    ${glowCircle(418, 188, 24, PALETTE.accent, 0.08 + hold * 0.42)}

    <!-- Kończyny bliższe (pierwszy plan) -->
    ${nearLeg}
    ${nearArm}

    <!-- Głowa neutralnie (wzrok na matę) -->
    <g transform="translate(216, 182)">
      <circle cx="0" cy="0" r="23" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <path d="M -20,-10 C -12,-26 14,-26 22,-8 C 12,-14 -8,-12 -18,2 Z" fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <circle cx="-11" cy="5" r="2.2" fill="${PALETTE.outline}" />
    </g>

    <!-- Pozioma zielona przerywana linia neutralnego kręgosłupa -->
    <line x1="106" y1="164" x2="594" y2="164" stroke="${PALETTE.accent}" stroke-width="3" stroke-dasharray="8 6" opacity="${(0.35 + hold * 0.65).toFixed(2)}" />

    <!-- Strzałka wypychania pięty w tył (poziomo!) -->
    <g stroke="${PALETTE.teal}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(hold * 0.95).toFixed(2)}">
      <path d="M 526,226 L 578,226" />
      <path d="M 570,219 L 578,226 L 570,233" />
    </g>

    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 6. OTWIERANIE ODCINKA PIERSIOWEGO (Open Book)
 * Górne kolano ZABLOKOWANE na wałku piankowym (symbol kłódki), otwieranie klatki piersiowej i górnej ręki.
 */
function renderOpenBook(state) {
  const mirror = state.side === 'right';
  let open = 0; // 0 = zamknięta książka, 1 = pełne otwarcie klatki
  let cue = `ZABLOKUJ KOLANO NA WAŁKU (${mirror ? 'PRAWA' : 'LEWA'})`;
  let cueColor = '#64748B';

  if (state.phase === 'work') {
    const cycle = state.elapsedInStep % 9;
    if (cycle < 4) {
      open = easeInOutCubic(cycle / 4);
      cue = 'WYDECH — OTWIERAJ KLATKĘ (KOLANO STOI!)';
      cueColor = '#10B981';
    } else if (cycle < 6) {
      open = 1;
      cue = 'WDECH W OTWARCIU — ŻEBRA ROZLUŹNIONE';
      cueColor = '#0D9488';
    } else {
      open = 1 - easeInOutCubic((cycle - 6) / 3);
      cue = 'POWOLNY POWRÓT';
      cueColor = '#0D9488';
    }
  } else if (state.phase === 'switch') {
    cue = 'POŁÓŻ SIĘ NA DRUGIM BOKU';
    cueColor = '#F59E0B';
  }

  // Kąt otwieranej ręki (od -160° w lewo-dół do -24° w prawo-górę)
  const angleDeg = lerp(-158, -24, open);
  const rad = (angleDeg * Math.PI) / 180;
  const shoulderX = 278;
  const shoulderY = 178;
  const handX = shoulderX + Math.cos(rad) * 142;
  const handY = shoulderY + Math.sin(rad) * 110;

  const scene = `
    <!-- Mata w rzucie izometrycznym 3/4 -->
    <polygon points="88,218 190,118 594,254 494,352" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Złożony ręcznik pod głową -->
    <polygon points="154,166 206,136 244,154 192,184" fill="${PALETTE.towel}" stroke="${PALETTE.outline}" stroke-width="2.2" stroke-linejoin="round" />

    <!-- Wałek piankowy z przodu (blokuje górne kolano!) -->
    <g transform="translate(318, 266) rotate(-32)">
      <rect x="-42" y="-18" width="84" height="36" rx="14" fill="${PALETTE.roller}" stroke="${PALETTE.outline}" stroke-width="2.4" />
      <ellipse cx="-32" cy="0" rx="10" ry="18" fill="${PALETTE.rollerDark}" stroke="${PALETTE.outline}" stroke-width="2.2" />
    </g>

    <!-- Dolna noga wyprostowana wzdłuż maty -->
    <path d="M 382,216 L 548,274 L 566,266" fill="none" stroke="${PALETTE.outline}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 382,216 L 548,274 L 566,266" fill="none" stroke="${PALETTE.skinDark}" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Dolna ręka wyciągnięta na macie przed klatką -->
    <path d="M 244,196 L 136,248" fill="none" stroke="${PALETTE.outline}" stroke-width="20" stroke-linecap="round" />
    <path d="M 244,196 L 136,248" fill="none" stroke="${PALETTE.skin}" stroke-width="15" stroke-linecap="round" />

    <!-- Miednica / spodenki (ZABLOKOWANE — zero obrotu!) -->
    <path d="M 326,184 C 354,174 388,186 404,206 L 382,246 L 320,234 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Górna noga ugięta 90° oparta na wałku -->
    <path d="M 358,204 L 326,256 L 444,296 L 460,290" fill="none" stroke="${PALETTE.outline}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 358,204 L 326,256 L 444,296 L 460,290" fill="none" stroke="${PALETTE.skin}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Tułów (odcinek piersiowy delikatnie otwiera się wraz z ręką) -->
    <path d="M 232,${(178 - open * 10).toFixed(1)}
             L 284,${(152 - open * 14).toFixed(1)}
             L 346,186
             L 322,232
             L 234,204 Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Ślad pozycji startowej ręki (półprzezroczysty) -->
    <line x1="258" y1="184" x2="144" y2="232" stroke="${PALETTE.skin}" stroke-width="12" stroke-linecap="round" opacity="0.28" />

    <!-- Łuk ruchu otwierania klatki -->
    <path d="M 148,224 C 166,94 314,62 414,126" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" stroke-dasharray="6 5" opacity="0.7" />
    <path d="M 405,118 L 416,127 L 403,131" fill="none" stroke="${PALETTE.teal}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.85" />

    <!-- Górna ręka wykonująca ruch Open Book -->
    <path d="M ${shoulderX},${shoulderY} L ${handX.toFixed(1)},${handY.toFixed(1)}"
      fill="none" stroke="${PALETTE.outline}" stroke-width="22" stroke-linecap="round" />
    <path d="M ${shoulderX},${shoulderY} L ${handX.toFixed(1)},${handY.toFixed(1)}"
      fill="none" stroke="${PALETTE.skin}" stroke-width="17" stroke-linecap="round" />
    <circle cx="${handX.toFixed(1)}" cy="${handY.toFixed(1)}" r="9" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.3" />

    <!-- Głowa (podąża wzrokiem za otwierającą się dłonią) -->
    <g transform="translate(216, 152) rotate(${lerp(-18, 22, open).toFixed(1)})">
      <circle cx="0" cy="0" r="22" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <path d="M -20,4 C -24,-14 -8,-24 10,-20 C -2,-14 -8,-2 -12,12 Z" fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <circle cx="6" cy="-4" r="2" fill="${PALETTE.outline}" />
    </g>

    <!-- Poświata stabilizacji kolana + ikona kłódki na miednicy -->
    ${glowCircle(326, 256, 26, PALETTE.accent, 0.36)}
    ${glowCircle(364, 198, 24, PALETTE.accent, 0.28)}
    <g transform="translate(352, 154)">
      <rect x="0" y="10" width="22" height="17" rx="4" fill="${PALETTE.accent}" />
      <path d="M 5,10 V 6 A 6,6 0 0 1 17,6 V 10" fill="none" stroke="${PALETTE.accent}" stroke-width="3" />
      <circle cx="11" cy="18" r="2.3" fill="#FFFFFF" />
    </g>
  `;

  return `
    <g transform="${mirror ? 'translate(680, 0) scale(-1, 1)' : ''}">
      ${scene}
    </g>
    ${stageBadge(cue, cueColor)}
  `;
}

/**
 * 7. ROZCIĄGANIE ZGINACZY BIODER W KLĘKU JEDNONÓŻ
 * Pionowy tułów (ucho–bark–biodro–kolano), mocne spięcie pośladka i minimalne przesunięcie miednicy o 2–4 cm w przód!
 */
function renderHipFlexor(state) {
  const hold = computeHoldFactor(state.phase, state.elapsedInStep, state.stepDuration);
  const mirror = state.side === 'right';
  const shiftX = hold * 20; // subtelne przesunięcie miednicy w przód BEZ przeprostu!
  const breathPulse = (Math.sin(state.wallTime * 1.6) + 1) * 0.5;

  let cue = `KLĘK JEDNONÓŻ (${mirror ? 'PRAWE' : 'LEWE'} BIODRO)`;
  let cueColor = '#64748B';
  if (state.phase === 'work') {
    cue = `NAPNIJ POŚLADEK + LEKKO W PRZÓD (${mirror ? 'PRAWE' : 'LEWE'})`;
    cueColor = '#10B981';
  } else if (state.phase === 'switch') {
    cue = 'ZMIEŃ NOGĘ KLĘCZĄCĄ';
    cueColor = '#F59E0B';
  }

  const hipX = 310 + shiftX;
  const kneeBackX = 304;
  const kneeFrontX = 434 + shiftX * 0.55;

  const scene = `
    <!-- Mata -->
    <rect x="112" y="314" width="456" height="18" rx="9" fill="${PALETTE.mat}" stroke="${PALETTE.matEdge}" stroke-width="2" />

    <!-- Miękki złożony ręcznik pod kolanem -->
    <rect x="272" y="298" width="64" height="16" rx="6" fill="#6FB3A7" stroke="${PALETTE.outline}" stroke-width="2.2" />

    <!-- Klęcząca (tylna) noga -->
    <path d="M 192,304 L ${kneeBackX},302 L ${hipX.toFixed(1)},216"
      fill="none" stroke="${PALETTE.outline}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 192,304 L ${kneeBackX},302 L ${hipX.toFixed(1)},216"
      fill="none" stroke="${PALETTE.skin}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Przednia noga (stopa płasko na macie) -->
    <path d="M ${(hipX + 14).toFixed(1)},216 L ${kneeFrontX.toFixed(1)},214 L 444,310 L 474,310"
      fill="none" stroke="${PALETTE.outline}" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M ${(hipX + 14).toFixed(1)},216 L ${kneeFrontX.toFixed(1)},214 L 444,310 L 474,310"
      fill="none" stroke="${PALETTE.skin}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Spodenki / miednica -->
    <path d="M ${(hipX - 28).toFixed(1)},196 L ${(hipX + 46).toFixed(1)},198 L ${(hipX + 40).toFixed(1)},242 L ${(hipX - 24).toFixed(1)},250 Z"
      fill="${PALETTE.shorts}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Poświata napięcia tylnego pośladka (zielony) + rozciągania przodu biodra (morski) -->
    ${glowCircle(hipX - 24, 218, 24, PALETTE.accent, 0.14 + hold * 0.45)}
    ${glowCircle(hipX + 8, 242, 22 + breathPulse * 3, PALETTE.teal, 0.12 + hold * 0.4)}

    <!-- Idealnie PIONOWY tułów (ZERO wygięcia lędźwi w tył!) -->
    <path d="M ${(hipX - 24).toFixed(1)},104 L ${(hipX + 26).toFixed(1)},104 L ${(hipX + 24).toFixed(1)},198 L ${(hipX - 26).toFixed(1)},198 Z"
      fill="${PALETTE.shirt}" stroke="${PALETTE.outline}" stroke-width="2.5" stroke-linejoin="round" />

    <!-- Ramię i dłoń na biodrze -->
    <path d="M ${(hipX - 8).toFixed(1)},118 L ${(hipX - 38).toFixed(1)},160 L ${(hipX + 4).toFixed(1)},192"
      fill="none" stroke="${PALETTE.outline}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M ${(hipX - 8).toFixed(1)},118 L ${(hipX - 38).toFixed(1)},160 L ${(hipX + 4).toFixed(1)},192"
      fill="none" stroke="${PALETTE.skin}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />

    <!-- Głowa (wzrok prosto przed siebie) -->
    <g transform="translate(${(hipX + 4).toFixed(1)}, 68)">
      <rect x="-10" y="18" width="20" height="22" rx="6" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.3" />
      <circle cx="0" cy="0" r="24" fill="${PALETTE.skin}" stroke="${PALETTE.outline}" stroke-width="2.5" />
      <path d="M -22,-4 C -24,-24 8,-28 20,-12 C 8,-14 -8,-10 -14,6 Z" fill="${PALETTE.hair}" stroke="${PALETTE.outline}" stroke-width="2.2" />
      <circle cx="12" cy="-3" r="2.2" fill="${PALETTE.outline}" />
      <path d="M 10,8 Q 15,10 19,7" fill="none" stroke="${PALETTE.outline}" stroke-width="2" stroke-linecap="round" />
    </g>

    <!-- Pionowa zielona linia osi (ucho → bark → biodro → kolano) -->
    <line x1="${hipX.toFixed(1)}" y1="30" x2="${hipX.toFixed(1)}" y2="308"
      stroke="${PALETTE.accent}" stroke-width="2.8" stroke-dasharray="7 6" opacity="0.85" />

    <!-- Mała pozioma strzałka subtelnego przesunięcia miednicy -->
    <g stroke="${PALETTE.teal}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${(0.35 + hold * 0.65).toFixed(2)}">
      <path d="M ${(hipX + 36).toFixed(1)},186 L ${(hipX + 68).toFixed(1)},186" />
      <path d="M ${(hipX + 60).toFixed(1)},179 L ${(hipX + 68).toFixed(1)},186 L ${(hipX + 60).toFixed(1)},193" />
    </g>
  `;

  return `
    <g transform="${mirror ? 'translate(680, 0) scale(-1, 1)' : ''}">
      ${scene}
    </g>
    ${stageBadge(cue, cueColor)}
  `;
}

window.ExerciseAnimator = class ExerciseAnimator {
  constructor(svgElement) {
    this.svg = svgElement;
    this.rafId = null;
    this.stateProvider = null;
    this.initSvgShell();
  }

  initSvgShell() {
    this.svg.innerHTML = `
      <defs>
        <filter id="softGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="11" result="blur" />
        </filter>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--stage-bg-top, #F8FAFC)" />
          <stop offset="100%" stop-color="var(--stage-bg-bot, #EFF5F6)" />
        </linearGradient>
      </defs>
      <rect width="680" height="360" fill="url(#bgGrad)" />
      <g id="anim-layer"></g>
    `;
    this.layer = this.svg.querySelector('#anim-layer');
  }

  start(stateProvider) {
    this.stateProvider = stateProvider;
    const loop = (now) => {
      if (this.stateProvider) {
        const state = this.stateProvider(now / 1000);
        this.render(state);
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  render(state) {
    let markup = '';
    switch (state.exerciseId) {
      case 'pos_90_90':
        markup = renderPos9090(state);
        break;
      case 'cat_camel':
        markup = renderCatCamel(state);
        break;
      case 'mcgill_curl_up':
        markup = renderCurlUp(state);
        break;
      case 'side_plank':
        markup = renderSidePlank(state);
        break;
      case 'bird_dog':
        markup = renderBirdDog(state);
        break;
      case 'open_book':
        markup = renderOpenBook(state);
        break;
      case 'hip_flexor':
        markup = renderHipFlexor(state);
        break;
      default:
        markup = renderPos9090(state);
    }
    this.layer.innerHTML = markup;
  }
}
