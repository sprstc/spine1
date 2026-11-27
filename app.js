/**
 * Katalog 7 ćwiczeń Fazy 1:
 * Odciążenie odcinka lędźwiowego, stabilizacja neutralna (McGill Big 3) oraz mobilność bioder i odcinka piersiowego.
 */
const EXERCISES = [
  {
    id: 'pos_90_90',
    order: 1,
    name: 'Pozycja 90/90 + oddech 360°',
    shortName: 'Odciążenie 90/90',
    category: 'Dekompresja',
    image: 'assets/01_90_90.jpg',
    goal: 'Zdejmuje obciążenie osiowe z dolnych dysków lędźwiowych i rozluźnia napięte mięśnie przykręgosłupowe.',
    cues: [
      'Łydki oparte na krześle lub kanapie — kąt ok. 90° w kolanach i biodrach.',
      'Pod lędźwiami cienki zwinięty ręcznik (tylko jeśli zwiększa komfort).',
      'Wdech nosem 4 s (żebra rozszerzają się na boki 360°), długi luźny wydech ustami 6 s.',
    ],
    avoid: 'Nie wciskaj lędźwi na siłę w podłogę i nie unoś klatki piersiowej w górę przy wdechu.',
  },
  {
    id: 'cat_camel',
    order: 2,
    name: 'Koci grzbiet (mały zakres)',
    shortName: 'Koci grzbiet',
    category: 'Mobilizacja',
    image: 'assets/05_cat_camel.jpg',
    goal: 'Delikatnie „smaruje” i nawadnia dyski międzykręgowe w pozycji bez obciążenia osiowego.',
    cues: [
      'Klęk podparty: dłonie pod barkami, kolana pod biodrami.',
      'Wydech: delikatnie zaokrąglij plecy w górę (tylko 30–40% zakresu!).',
      'Wdech: płynny powrót do pozycji neutralnej — bez zapadania się w przeprost.',
    ],
    avoid: 'Nigdy nie dociskaj skrajnych pozycji i nie zapadaj brzucha w głęboki przeprost.',
  },
  {
    id: 'mcgill_curl_up',
    order: 3,
    name: 'Zmodyfikowane spięcie McGilla',
    shortName: 'Spięcie McGilla',
    category: 'McGill Big 3',
    image: 'assets/02_curl_up.jpg',
    goal: 'Wzmacnia przednią ścianę brzucha bez zginania lędźwi i bez zwiększania nacisku na tylną część dysku.',
    cues: [
      'Jedna noga prosta, druga ugięta; obie dłonie płasko pod odcinkiem lędźwiowym.',
      'Napnij lekko brzuch (bracing) i unieś głowę oraz łopatki tylko 2–3 cm w górę.',
      'Szyja sztywna w linii z tułowiem, wzrok prosto w sufit. Oddychaj płytko.',
    ],
    avoid: 'Nie rób klasycznych brzuszków, nie przyciągaj brody do klatki i nie podpieraj się na łokciach.',
  },
  {
    id: 'side_plank',
    order: 4,
    name: 'Deska bokiem (na kolanach)',
    shortName: 'Deska bokiem',
    category: 'McGill Big 3',
    image: 'assets/03_side_plank.jpg',
    goal: 'Buduje boczny gorset mięśniowy (skośne + pośladek średni), chroniąc dolny odcinek kręgosłupa przed siłami ścinającymi.',
    cues: [
      'Przedramię płasko na macie, łokieć dokładnie pod barkiem.',
      'Na start Fazy 1 ugnij oba kolana 90° w tył (stopy za sobą).',
      'Unieś biodra w górę i lekko w przód — głowa, tułów i uda w jednej linii prostej.',
    ],
    avoid: 'Nie pozwalaj biodrom opadać w „banana” i nie podpieraj się na wyprostowanej ręce.',
  },
  {
    id: 'bird_dog',
    order: 5,
    name: 'Ptak–Pies (Bird-Dog)',
    shortName: 'Ptak–Pies',
    category: 'McGill Big 3',
    image: 'assets/04_bird_dog.jpg',
    goal: 'Wzmacnia głębokie mięśnie grzbietu i pośladki przy idealnie neutralnych lędźwiach.',
    cues: [
      'Napnij lekko brzuch (wyobraź sobie pełną szklankę wody na plecach).',
      'Wyciągnij PRZECIWNĄ rękę w przód (pięść) i wypchnij PRZECIWNĄ piętę prosto w tył.',
      'Noga poziomo — NIE wyżej niż biodro! Palce stopy w dół, wzrok w matę.',
    ],
    avoid: 'Nie zadzieraj nogi wysoko w górę i nie wyginaj lędźwi w przeprost — to nadmiernie ściska stawy międzykręgowe.',
  },
  {
    id: 'open_book',
    order: 6,
    name: 'Otwieranie odcinka piersiowego',
    shortName: 'Open Book',
    category: 'Mobilność góry',
    image: 'assets/06_open_book.jpg',
    goal: 'Uruchamia odcinek piersiowy, aby przy codziennych skrętach tułowia odciążyć odcinek lędźwiowy.',
    cues: [
      'Leżenie na boku, dolna noga prosta, głowa na ręczniku.',
      'Górne kolano ugięte 90° i PRZYCISKANE do wałka lub zwiniętego koca (blokuje miednicę!).',
      'Na wydechu otwieraj górną rękę i klatkę w tył, zatrzymując się, zanim kolano oderwie się od wałka.',
    ],
    avoid: 'Nie odrywaj górnego kolana od wałka — ruch ma zachodzić w klatce piersiowej, nie w lędźwiach.',
  },
  {
    id: 'hip_flexor',
    order: 7,
    name: 'Rozciąganie zginaczy bioder',
    shortName: 'Zginacze bioder',
    category: 'Mobilność bioder',
    image: 'assets/07_hip_flexor.jpg',
    goal: 'Rozluźnia spięty przód bioder (częsty przy długim siedzeniu) i poprawia mechanikę miednicy.',
    cues: [
      'Klęk jednonóż na miękkim podłożu — ucho, bark, biodro i dolne kolano w pionie.',
      'Mocno napnij pośladek nogi klęczącej i lekko „schowaj” żebra.',
      'Przesuń miednicę w przód tylko o 2–4 cm — poczujesz rozciąganie z przodu biodra.',
    ],
    avoid: 'Nie rób głębokiego wykroku z wygięciem lędźwi w tył — trzymaj tułów pionowo i spięty pośladek.',
  },
];

const PYRAMID_PRESETS = {
  gentle: [3, 2, 1],
  standard: [4, 3, 2],
  progress: [5, 4, 3],
  advanced: [6, 4, 2],
};

const DEFAULT_SETTINGS = {
  mode: 'full', // 'full' | 'reset'
  pyramid: 'standard', // gentle | standard | progress | advanced
  holdSec: 8, // 6 | 8 | 10
  decompressionMin: 5, // 2 | 5 | 10
  sidePlankMode: 'knees', // 'knees' | 'full'
  voiceProfile: 'marek', // 'marek' | 'zofia'
  soundOn: true,
  voiceOn: true,
  darkTheme: false,
};

/**
 * Syntezator łagodnych, przyjemnych dźwięków treningowych (Web Audio API — 0 zewnętrznych plików).
 */
class SoundCoach {
  constructor() {
    this.ctx = null;
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.14, delay = 0) {
    this.ensureCtx();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  tick() {
    this.playTone(620, 0.07, 'triangle', 0.08);
  }

  workStart() {
    this.playTone(523.25, 0.14, 'sine', 0.14, 0);     // C5
    this.playTone(659.25, 0.22, 'sine', 0.16, 0.1);   // E5
  }

  restStart() {
    this.playTone(440, 0.14, 'sine', 0.11, 0);        // A4
    this.playTone(349.23, 0.22, 'sine', 0.11, 0.11);  // F4
  }

  switchSide() {
    this.playTone(587.33, 0.12, 'triangle', 0.13, 0);
    this.playTone(587.33, 0.16, 'triangle', 0.13, 0.15);
  }

  breathCue(isInhale) {
    this.playTone(isInhale ? 392 : 329.63, 0.28, 'sine', 0.045, 0);
  }

  complete() {
    this.playTone(523.25, 0.18, 'sine', 0.15, 0);
    this.playTone(659.25, 0.18, 'sine', 0.15, 0.14);
    this.playTone(783.99, 0.26, 'sine', 0.16, 0.28);
    this.playTone(1046.5, 0.45, 'sine', 0.14, 0.42);
  }
}

/**
 * Naturalny lektor głosowy (pre-generowane nagrania Neural TTS: pl-PL-MarekNeural / pl-PL-ZofiaNeural).
 * Odtwarza przez współdzielony AudioContext (niezawodne na iOS Safari nawet po 20 min treningu),
 * z bezpiecznym fallbackiem do pojedynczego elementu <audio> (tryb file://) oraz Web Speech API.
 */
class VoiceCoach {
  constructor(soundCoach) {
    this.sound = soundCoach;
    this.profile = 'marek';
    this.bufferCache = new Map();
    this.inflight = new Map();
    this.currentSource = null;
    this.sharedAudio = typeof Audio !== 'undefined' ? new Audio() : null;
    this.fallbackVoice = null;

    if ('speechSynthesis' in window) {
      const load = () => {
        const voices = window.speechSynthesis.getVoices();
        this.fallbackVoice =
          voices.find((v) => v.lang.toLowerCase() === 'pl-pl' && v.localService) ||
          voices.find((v) => v.lang.toLowerCase().startsWith('pl')) ||
          null;
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  setProfile(profile) {
    this.profile = profile === 'zofia' ? 'zofia' : 'marek';
  }

  cueUrl(cueId) {
    return `assets/audio/${this.profile}/${cueId}.mp3`;
  }

  unlock() {
    this.sound.ensureCtx();
    if (this.sharedAudio && typeof location !== 'undefined' && location.protocol === 'file:') {
      try {
        this.sharedAudio.muted = true;
        this.sharedAudio.play().catch(() => {});
        this.sharedAudio.pause();
        this.sharedAudio.muted = false;
      } catch (_) {}
    }
  }

  async loadBuffer(cueId) {
    if (!cueId || typeof fetch === 'undefined') return null;
    if (typeof location !== 'undefined' && location.protocol === 'file:') return null;
    const key = `${this.profile}:${cueId}`;
    if (this.bufferCache.has(key)) return this.bufferCache.get(key);
    if (this.inflight.has(key)) return this.inflight.get(key);

    const p = (async () => {
      try {
        this.sound.ensureCtx();
        if (!this.sound.ctx) return null;
        const resp = await fetch(this.cueUrl(cueId));
        if (!resp.ok) return null;
        const arr = await resp.arrayBuffer();
        const buf = await this.sound.ctx.decodeAudioData(arr);
        this.bufferCache.set(key, buf);
        return buf;
      } catch (_) {
        return null;
      } finally {
        this.inflight.delete(key);
      }
    })();

    this.inflight.set(key, p);
    return p;
  }

  preload(cueIds) {
    if (!cueIds || !cueIds.length) return;
    cueIds.forEach((id) => {
      if (id) this.loadBuffer(id);
    });
  }

  async speakCue(cueId, fallbackText, enabled) {
    if (!enabled) return;
    this.stop();

    if (cueId) {
      // 1. Preferowany tor: Web Audio API (0 opóźnienia, w pełni kompatybilny z iOS Safari po odblokowaniu)
      const buf = await this.loadBuffer(cueId);
      if (buf && this.sound.ctx) {
        try {
          if (this.sound.ctx.state === 'suspended') await this.sound.ctx.resume();
          const src = this.sound.ctx.createBufferSource();
          const gain = this.sound.ctx.createGain();
          gain.gain.value = 1.05;
          src.buffer = buf;
          src.connect(gain);
          gain.connect(this.sound.ctx.destination);
          this.currentSource = src;
          src.onended = () => {
            if (this.currentSource === src) this.currentSource = null;
          };
          src.start(0);
          return;
        } catch (_) {
          // Przejdź do fallbacku
        }
      }

      // 2. Fallback dla trybu offline file:// — pojedynczy współdzielony element Audio
      if (this.sharedAudio) {
        try {
          this.sharedAudio.src = this.cueUrl(cueId);
          this.sharedAudio.currentTime = 0;
          await this.sharedAudio.play();
          return;
        } catch (_) {
          // Przejdź do Web Speech API
        }
      }
    }

    // 3. Ostateczny fallback: systemowy Web Speech API
    if (fallbackText && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(fallbackText);
        u.lang = 'pl-PL';
        u.rate = 0.98;
        if (this.fallbackVoice) u.voice = this.fallbackVoice;
        window.speechSynthesis.speak(u);
      } catch (_) {}
    }
  }

  stop() {
    if (this.currentSource) {
      try {
        this.currentSource.stop();
      } catch (_) {}
      this.currentSource = null;
    }
    if (this.sharedAudio) {
      try {
        this.sharedAudio.pause();
        this.sharedAudio.currentTime = 0;
      } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
}

/**
 * Buduje precyzyjną listę kroków czasowych na podstawie wybranych ćwiczeń i ustawień.
 */
function buildTimeline(settings, singleExerciseId = null) {
  const steps = [];
  const pyramid = PYRAMID_PRESETS[settings.pyramid] || PYRAMID_PRESETS.standard;
  const holdSec = Number(settings.holdSec) || 8;
  const decompSec = (Number(settings.decompressionMin) || 5) * 60;

  let selectedIds;
  if (singleExerciseId) {
    selectedIds = [singleExerciseId];
  } else if (settings.mode === 'reset') {
    selectedIds = ['pos_90_90', 'cat_camel', 'open_book', 'hip_flexor'];
  } else {
    selectedIds = EXERCISES.map((e) => e.id);
  }

  const pushStep = (step) => steps.push(step);

  for (const id of selectedIds) {
    const ex = EXERCISES.find((e) => e.id === id);
    if (!ex) continue;

    if (id === 'pos_90_90') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Pozycja 90/90',
        sublabel: 'Połóż łydki na krześle, dłonie na dolnych żebrach',
        duration: 10,
        side: 'both',
        cueId: 'prep_90_90',
        voice: 'Pozycja odciążająca dziewięćdziesiąt na dziewięćdziesiąt. Połóż łydki na krześle i rozluźnij plecy.',
      });
      pushStep({
        exerciseId: id,
        phase: 'work',
        label: 'Odciążenie i oddech 360°',
        sublabel: '4 s spokojny wdech nosem • 6 s długi wydech ustami',
        duration: decompSec,
        side: 'both',
        cueId: 'work_90_90',
        voice: 'Start. Oddychaj spokojnie przeponą. Cztery sekundy wdech nosem, sześć sekund długi, swobodny wydech.',
      });
    } else if (id === 'cat_camel') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Koci grzbiet',
        sublabel: 'Klęk podparty — mały, płynny zakres ruchu',
        duration: 8,
        side: 'both',
        cueId: 'prep_cat',
        voice: 'Przejdź do klęku podpartego. Delikatny koci grzbiet w małym, bezbólowym zakresie.',
      });
      pushStep({
        exerciseId: id,
        phase: 'work',
        label: 'Koci grzbiet — 8 płynnych cykli',
        sublabel: 'Bez dociskania końców zakresu i bez przeprostu',
        duration: 64,
        side: 'both',
        cueId: 'work_cat',
        voice: 'Start. Płynnie zaokrąglij plecy na wydechu i spokojnie wróć do neutralnej pozycji.',
      });
    } else if (id === 'mcgill_curl_up') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Spięcie McGilla',
        sublabel: 'Jedna noga prosta, druga ugięta, dłonie płasko pod lędźwiami',
        duration: 10,
        side: 'left',
        cueId: 'prep_curl',
        voice: 'Zmodyfikowane spięcie McGilla. Połóż się na plecach, jedna noga prosta, dłonie płasko pod lędźwiami.',
      });
      pyramid.forEach((reps, roundIdx) => {
        const legSide = roundIdx % 2 === 0 ? 'left' : 'right';
        const legTxt = legSide === 'left' ? 'lewa noga ugięta' : 'prawa noga ugięta';
        const roundCue = ['curl_s1', 'curl_s2', 'curl_s3'][roundIdx] || 'up';
        for (let r = 1; r <= reps; r++) {
          pushStep({
            exerciseId: id,
            phase: 'work',
            label: `Napięcie — seria ${roundIdx + 1}/${pyramid.length} (${r}/${reps})`,
            sublabel: `Unieś głowę i łopatki 2–3 cm • ${legTxt}`,
            duration: holdSec,
            side: legSide,
            cueId: r === 1 ? roundCue : 'up',
            voice: r === 1 ? `Seria ${roundIdx + 1}. Start, unieś głowę dwa centymetry.` : 'W górę.',
          });
          if (r < reps) {
            pushStep({
              exerciseId: id,
              phase: 'rest',
              label: 'Krótkie rozluźnienie',
              sublabel: 'Opuść głowę na matę, spokojny oddech',
              duration: 4,
              side: legSide,
              cueId: 'relax',
              voice: 'Rozluźnij.',
            });
          }
        }
        if (roundIdx < pyramid.length - 1) {
          pushStep({
            exerciseId: id,
            phase: 'rest',
            label: `Przerwa między seriami + zamień nogi`,
            sublabel: 'Zamień nogę prostą z ugiętą',
            duration: 18,
            side: legSide === 'left' ? 'right' : 'left',
            cueId: 'rest_curl',
            voice: 'Przerwa osiemnaście sekund. Zamień nogę prostą z ugiętą.',
          });
        }
      });
    } else if (id === 'side_plank') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Deska bokiem (lewa)',
        sublabel: settings.sidePlankMode === 'knees'
          ? 'Przedramię pod barkiem, oba kolana ugięte 90° w tył'
          : 'Przedramię pod barkiem, nogi wyprostowane',
        duration: 10,
        side: 'left',
        cueId: 'prep_plank',
        voice: 'Deska bokiem, lewa strona. Łokieć dokładnie pod barkiem, kolana ugięte w tył.',
      });
      pyramid.forEach((reps, roundIdx) => {
        ['left', 'right'].forEach((side, sideIdx) => {
          const sideTxt = side === 'left' ? 'Lewa strona' : 'Prawa strona';
          for (let r = 1; r <= reps; r++) {
            pushStep({
              exerciseId: id,
              phase: 'work',
              label: `${sideTxt} — seria ${roundIdx + 1}/${pyramid.length} (${r}/${reps})`,
              sublabel: 'Biodra w górę i lekko w przód • jedna linia ciała',
              duration: holdSec,
              side,
              cueId: r === 1 ? (side === 'left' ? 'plank_left' : 'plank_right') : 'up',
              voice: r === 1 ? `${sideTxt}, start. Biodra w górę.` : 'W górę.',
            });
            if (r < reps) {
              pushStep({
                exerciseId: id,
                phase: 'rest',
                label: 'Rozluźnienie',
                sublabel: 'Opuść biodra na matę',
                duration: 4,
                side,
                cueId: 'drop',
                voice: 'Opuść.',
              });
            }
          }
          if (sideIdx === 0) {
            pushStep({
              exerciseId: id,
              phase: 'switch',
              label: 'Zmiana strony → Prawa strona',
              sublabel: 'Obróć się na prawe przedramię',
              duration: 8,
              side: 'right',
              cueId: 'switch_plank_right',
              voice: 'Zmiana na prawą stronę.',
            });
          } else if (roundIdx < pyramid.length - 1) {
            pushStep({
              exerciseId: id,
              phase: 'rest',
              label: 'Przerwa między seriami → Lewa strona',
              sublabel: 'Odpocznij i ustaw się ponownie na lewym boku',
              duration: 18,
              side: 'left',
              cueId: 'rest_plank',
              voice: 'Przerwa osiemnaście sekund. Następnie wracamy na lewą stronę.',
            });
          }
        });
      });
    } else if (id === 'bird_dog') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Ptak–Pies',
        sublabel: 'Klęk podparty — kręgosłup płasko, lekko napięty brzuch',
        duration: 10,
        side: 'left',
        cueId: 'prep_bd',
        voice: 'Ptak pies. Przejdź do klęku podpartego. Plecy płasko, nie wyginaj lędźwi.',
      });
      pyramid.forEach((reps, roundIdx) => {
        ['left', 'right'].forEach((side, sideIdx) => {
          const cueTxt = side === 'left' ? 'Prawa ręka + lewa noga' : 'Lewa ręka + prawa noga';
          for (let r = 1; r <= reps; r++) {
            pushStep({
              exerciseId: id,
              phase: 'work',
              label: `${cueTxt} — seria ${roundIdx + 1}/${pyramid.length} (${r}/${reps})`,
              sublabel: 'Wypychaj piętę poziomo w tył, nie unoś nogi wysoko',
              duration: holdSec,
              side,
              cueId: r === 1 ? (side === 'left' ? 'bd_left' : 'bd_right') : 'extend',
              voice: r === 1 ? `${cueTxt}. Start, pięta w tył.` : 'Wyciągnij.',
            });
            if (r < reps) {
              pushStep({
                exerciseId: id,
                phase: 'rest',
                label: 'Powrót pod tułów',
                sublabel: 'Utrzymuj płaskie plecy',
                duration: 4,
                side,
                cueId: 'ret',
                voice: 'Wróć.',
              });
            }
          }
          if (sideIdx === 0) {
            pushStep({
              exerciseId: id,
              phase: 'switch',
              label: 'Zmiana przekątnej → Lewa ręka + prawa noga',
              sublabel: 'Ustabilizuj brzuch przed kolejną stroną',
              duration: 6,
              side: 'right',
              cueId: 'switch_bd_right',
              voice: 'Zmiana przekątnej. Lewa ręka i prawa noga.',
            });
          } else if (roundIdx < pyramid.length - 1) {
            pushStep({
              exerciseId: id,
              phase: 'rest',
              label: 'Przerwa między seriami',
              sublabel: 'Rozluźnij nadgarstki i odpocznij',
              duration: 18,
              side: 'left',
              cueId: 'rest_18',
              voice: 'Przerwa osiemnaście sekund. Rozluźnij nadgarstki.',
            });
          }
        });
      });
    } else if (id === 'open_book') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Open Book (lewa)',
        sublabel: 'Leżenie na prawym boku, górne kolano dociśnięte do wałka',
        duration: 10,
        side: 'left',
        cueId: 'prep_ob',
        voice: 'Otwieranie odcinka piersiowego. Połóż się na boku i zablokuj górne kolano na wałku.',
      });
      pushStep({
        exerciseId: id,
        phase: 'work',
        label: 'Open Book — Lewa strona (6 powtórzeń)',
        sublabel: 'Otwieraj klatkę na wydechu — kolano ani drgnie!',
        duration: 54,
        side: 'left',
        cueId: 'work_ob_left',
        voice: 'Start. Sześć spokojnych otwarć klatki piersiowej. Kolano cały czas dociskaj do wałka.',
      });
      pushStep({
        exerciseId: id,
        phase: 'switch',
        label: 'Zmiana boku → Prawa strona',
        sublabel: 'Przełóż wałek i ułóż się na drugim boku',
        duration: 10,
        side: 'right',
        cueId: 'switch_ob_right',
        voice: 'Zmiana na drugi bok. Ponownie zablokuj górne kolano na wałku.',
      });
      pushStep({
        exerciseId: id,
        phase: 'work',
        label: 'Open Book — Prawa strona (6 powtórzeń)',
        sublabel: 'Otwieraj klatkę na wydechu, lędźwia zablokowane',
        duration: 54,
        side: 'right',
        cueId: 'work_ob_right',
        voice: 'Start. Prawa strona, spokojny oddech przy otwarciu klatki.',
      });
    } else if (id === 'hip_flexor') {
      pushStep({
        exerciseId: id,
        phase: 'prep',
        label: 'Przygotowanie: Zginacze bioder (lewe)',
        sublabel: 'Klęk na lewym kolanie (na ręczniku), tułów idealnie pionowo',
        duration: 10,
        side: 'left',
        cueId: 'prep_hf',
        voice: 'Rozciąganie zginaczy bioder. Uklęknij na lewym kolanie. Tułów idealnie pionowo.',
      });
      for (let round = 1; round <= 2; round++) {
        pushStep({
          exerciseId: id,
          phase: 'work',
          label: `Lewe biodro — seria ${round}/2`,
          sublabel: 'Napnij lewy pośladek i przesuń miednicę 2–4 cm w przód',
          duration: 30,
          side: 'left',
          cueId: round === 1 ? 'hf_left_1' : 'hf_left_2',
          voice: `Seria ${round}, lewe biodro. Napnij pośladek, plecy prosto, lekko w przód.`,
        });
        pushStep({
          exerciseId: id,
          phase: 'switch',
          label: 'Zmiana nogi → Prawe kolano na matę',
          sublabel: 'Ustaw pionową oś: ucho–bark–biodro–kolano',
          duration: 8,
          side: 'right',
          cueId: 'switch_hf_right',
          voice: 'Zmiana nogi. Uklęknij na prawym kolanie.',
        });
        pushStep({
          exerciseId: id,
          phase: 'work',
          label: `Prawe biodro — seria ${round}/2`,
          sublabel: 'Napnij prawy pośladek, bez przeprostu w lędźwiach',
          duration: 30,
          side: 'right',
          cueId: 'hf_right',
          voice: 'Start, prawe biodro. Pośladek napięty, bez wyginania lędźwi.',
        });
        if (round === 1) {
          pushStep({
            exerciseId: id,
            phase: 'switch',
            label: 'Zmiana nogi → Seria 2 (lewe biodro)',
            sublabel: 'Wracamy na lewe kolano',
            duration: 8,
            side: 'left',
            cueId: 'switch_hf_left',
            voice: 'Druga seria. Zmiana na lewe kolano.',
          });
        }
      }
    }
  }

  return steps;
}

function formatTime(sec) {
  const s = Math.max(0, Math.ceil(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem.toString().padStart(2, '0')}`;
}

function formatTotalMin(steps) {
  const totalSec = steps.reduce((acc, s) => acc + s.duration, 0);
  return `${Math.round(totalSec / 60)} min`;
}

// --- Zarządzanie stanem aplikacji ---
class RehabApp {
  constructor() {
    this.settings = this.loadSettings();
    this.history = this.loadHistory();
    this.sound = new SoundCoach();
    this.voice = new VoiceCoach(this.sound);
    this.voice.setProfile(this.settings.voiceProfile);
    this.wakeLock = null;

    this.singleExerciseId = null;
    this.viewMode = 'anim'; // 'anim' | 'ref'
    this.steps = [];
    this.stepIdx = 0;
    this.stepElapsed = 0;
    this.totalElapsed = 0;
    this.running = false;
    this.lastTickTs = null;
    this.lastCountSec = null;
    this.lastBreathHalf = null;

    this.cacheDom();
    this.applyTheme();
    this.animator = new ExerciseAnimator(this.dom.svgStage);
    this.rebuildWorkout(null, false);
    this.bindEvents();
    this.renderHistory();
    this.startAnimationLoop();
  }

  loadSettings() {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('rehab_faza1_settings') || '{}') };
    } catch {
      return { ...DEFAULT_SETTINGS };
    }
  }

  saveSettings() {
    localStorage.setItem('rehab_faza1_settings', JSON.stringify(this.settings));
  }

  loadHistory() {
    try {
      return JSON.parse(localStorage.getItem('rehab_faza1_history') || '[]');
    } catch {
      return [];
    }
  }

  saveHistory() {
    localStorage.setItem('rehab_faza1_history', JSON.stringify(this.history.slice(0, 40)));
  }

  cacheDom() {
    const $ = (id) => document.getElementById(id);
    this.dom = {
      svgStage: $('exercise-stage'),
      refCard: $('ref-image-wrap'),
      refImg: $('ref-image'),
      toggleHudBtn: $('btn-toggle-hud'),
      toggleViewBtn: $('btn-toggle-view'),
      modeFullBtn: $('mode-full'),
      modeResetBtn: $('mode-reset'),
      exTitle: $('ex-title'),
      exCategory: $('ex-category'),
      stepLabel: $('step-label'),
      stepSublabel: $('step-sublabel'),
      timerDigits: $('timer-digits'),
      timerPhasePill: $('timer-phase-pill'),
      timerRing: $('timer-ring-progress'),
      overallBar: $('overall-progress-fill'),
      overallText: $('overall-progress-text'),
      remainingText: $('overall-remaining-text'),
      btnPlay: $('btn-play'),
      btnPrev: $('btn-prev'),
      btnNext: $('btn-next'),
      btnRestart: $('btn-restart'),
      btnSound: $('btn-sound'),
      btnVoice: $('btn-voice'),
      btnTheme: $('btn-theme'),
      btnSettings: $('btn-settings'),
      btnPain: $('btn-pain'),
      cuesList: $('cues-list'),
      avoidText: $('avoid-text'),
      goalText: $('goal-text'),
      queueList: $('exercise-queue'),
      streakCount: $('streak-count'),
      historyDots: $('history-dots'),
      // Modals
      settingsModal: $('settings-modal'),
      painModal: $('pain-modal'),
      completeModal: $('complete-modal'),
      // Settings controls
      selPyramid: $('set-pyramid'),
      selHold: $('set-hold'),
      selDecomp: $('set-decomp'),
      selSidePlank: $('set-sideplank'),
      selVoice: $('set-voice'),
    };
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.settings.darkTheme ? 'dark' : 'light');
    this.dom.btnTheme.textContent = this.settings.darkTheme ? '☀️ Jasny' : '🌙 Ciemny';
    this.dom.btnSound.classList.toggle('is-off', !this.settings.soundOn);
    this.dom.btnSound.textContent = this.settings.soundOn ? '🔔 Dźwięk' : '🔇 Cisza';
    this.dom.btnVoice.classList.toggle('is-off', !this.settings.voiceOn);
    const vName = this.settings.voiceProfile === 'zofia' ? 'Zofia' : 'Marek';
    this.dom.btnVoice.textContent = this.settings.voiceOn ? `🗣️ ${vName} (Neural)` : '🗣️ Lektor WYŁ.';
  }

  async requestWakeLock() {
    try {
      if ('wakeLock' in navigator && !this.wakeLock) {
        this.wakeLock = await navigator.wakeLock.request('screen');
        this.wakeLock.addEventListener('release', () => {
          this.wakeLock = null;
        });
      }
    } catch (_) {
      // Optional browser capability
    }
  }

  releaseWakeLock() {
    if (this.wakeLock) {
      this.wakeLock.release().catch(() => {});
      this.wakeLock = null;
    }
  }

  rebuildWorkout(singleExerciseId = null, autoStart = false) {
    this.pause(true);
    this.singleExerciseId = singleExerciseId;
    this.steps = buildTimeline(this.settings, singleExerciseId);
    this.stepIdx = 0;
    this.stepElapsed = 0;
    this.totalElapsed = 0;
    this.lastCountSec = null;
    this.lastBreathHalf = null;

    this.dom.modeFullBtn.classList.toggle('active', !singleExerciseId && this.settings.mode === 'full');
    this.dom.modeResetBtn.classList.toggle('active', !singleExerciseId && this.settings.mode === 'reset');

    this.renderQueue();
    this.syncUI();

    if (autoStart) this.play();
  }

  get currentStep() {
    return this.steps[this.stepIdx] || this.steps[0];
  }

  get currentExercise() {
    return EXERCISES.find((e) => e.id === this.currentStep.exerciseId) || EXERCISES[0];
  }

  play() {
    if (this.running) return;
    this.voice.unlock();
    this.running = true;
    this.lastTickTs = performance.now();
    this.requestWakeLock();
    this.preloadUpcomingCues();

    if (this.stepElapsed < 0.2) {
      this.announceStep(this.currentStep);
    }
    this.updatePlayButton();
  }

  preloadUpcomingCues() {
    const ids = [];
    for (let i = this.stepIdx; i < Math.min(this.steps.length, this.stepIdx + 6); i++) {
      if (this.steps[i].cueId) ids.push(this.steps[i].cueId);
    }
    ids.push('complete');
    this.voice.preload(ids);
  }

  pause(silent = false) {
    this.running = false;
    this.lastTickTs = null;
    this.releaseWakeLock();
    if (silent) this.voice.stop();
    this.updatePlayButton();
  }

  togglePlay() {
    if (this.running) {
      this.pause();
    } else {
      this.play();
    }
  }

  announceStep(step) {
    if (this.settings.soundOn) {
      if (step.phase === 'work') this.sound.workStart();
      else if (step.phase === 'rest') this.sound.restStart();
      else if (step.phase === 'switch') this.sound.switchSide();
    }
    if (step.cueId || step.voice) {
      this.voice.speakCue(step.cueId, step.voice, this.settings.voiceOn);
    }
    this.preloadUpcomingCues();
  }

  goToStep(newIdx, autoAnnounce = true) {
    if (newIdx < 0) newIdx = 0;
    if (newIdx >= this.steps.length) {
      this.finishWorkout();
      return;
    }
    this.stepIdx = newIdx;
    this.stepElapsed = 0;
    this.lastCountSec = null;
    this.lastBreathHalf = null;
    this.syncUI();
    if (this.running && autoAnnounce) {
      this.announceStep(this.currentStep);
    }
  }

  jumpToExercise(exerciseId) {
    // Jeśli ćwiczenie jest w bieżącym planie — przeskocz do niego; jeśli nie — odpal tryb pojedynczy
    const idx = this.steps.findIndex((s) => s.exerciseId === exerciseId);
    if (idx !== -1) {
      this.goToStep(idx, this.running);
    } else {
      this.rebuildWorkout(exerciseId, false);
    }
  }

  skipCurrentExercise() {
    const curExId = this.currentStep.exerciseId;
    const nextIdx = this.steps.findIndex((s, i) => i > this.stepIdx && s.exerciseId !== curExId);
    if (nextIdx !== -1) {
      this.goToStep(nextIdx, this.running);
    } else {
      this.finishWorkout();
    }
  }

  finishWorkout() {
    this.pause(true);
    if (this.settings.soundOn) this.sound.complete();
    this.voice.speakCue(
      'complete',
      'Świetna robota! Zakończyłeś dzisiejszą sesję Fazy Pierwszej. Odpocznij chwilę i zapisz, jak czują się plecy.',
      this.settings.voiceOn,
    );
    this.dom.completeModal.classList.add('open');
  }

  recordSession(comfortScore) {
    const entry = {
      date: new Date().toISOString().slice(0, 10),
      ts: Date.now(),
      mode: this.singleExerciseId ? `Ćwiczenie: ${this.currentExercise.shortName}` : (this.settings.mode === 'reset' ? 'Szybki Reset' : 'Pełna Faza 1'),
      comfort: comfortScore,
    };
    this.history.unshift(entry);
    this.saveHistory();
    this.renderHistory();
    this.dom.completeModal.classList.remove('open');
  }

  renderHistory() {
    const uniqueDays = new Set(this.history.map((h) => h.date));
    this.dom.streakCount.textContent = `${uniqueDays.size} ${uniqueDays.size === 1 ? 'dzień' : 'dni'} z sesją`;

    // Ostatnie 7 dni
    const dots = [];
    const dayNames = ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const iso = d.toISOString().slice(0, 10);
      const done = uniqueDays.has(iso);
      dots.push(`
        <div class="day-dot ${done ? 'done' : ''} ${i === 0 ? 'today' : ''}" title="${iso}">
          <span>${dayNames[d.getDay()]}</span>
        </div>
      `);
    }
    this.dom.historyDots.innerHTML = dots.join('');
  }

  renderQueue() {
    const activeId = this.currentStep.exerciseId;
    const exIndices = new Map();
    this.steps.forEach((s, idx) => {
      if (!exIndices.has(s.exerciseId)) exIndices.set(s.exerciseId, idx);
    });

    this.dom.queueList.innerHTML = EXERCISES.map((ex) => {
      const inPlan = exIndices.has(ex.id);
      const firstStep = exIndices.get(ex.id);
      const isCurrent = ex.id === activeId;
      const isDone = inPlan && !isCurrent && this.stepIdx > firstStep &&
        this.steps.findIndex((s, i) => i >= this.stepIdx && s.exerciseId === ex.id) === -1;

      return `
        <button class="queue-item ${isCurrent ? 'active' : ''} ${isDone ? 'done' : ''} ${!inPlan ? 'muted' : ''}"
                data-ex="${ex.id}" type="button">
          <span class="queue-num">${isDone ? '✓' : ex.order}</span>
          <span class="queue-meta">
            <strong>${ex.shortName}</strong>
            <small>${ex.category}${!inPlan ? ' • poza trybem' : ''}</small>
          </span>
        </button>
      `;
    }).join('');
  }

  updatePlayButton() {
    this.dom.btnPlay.innerHTML = this.running
      ? '<span class="icon">⏸</span> Pauza'
      : '<span class="icon">▶</span> Start';
    this.dom.btnPlay.classList.toggle('is-running', this.running);
  }

  syncUI() {
    const step = this.currentStep;
    const ex = this.currentExercise;

    // Nagłówek ćwiczenia i instrukcje
    this.dom.exTitle.textContent = ex.name;
    this.dom.exCategory.textContent = `${ex.order}/7 • ${ex.category}`;
    this.dom.stepLabel.textContent = step.label;
    this.dom.stepSublabel.textContent = step.sublabel;
    this.dom.goalText.textContent = ex.goal;
    this.dom.avoidText.textContent = ex.avoid;
    this.dom.cuesList.innerHTML = ex.cues.map((c) => `<li>${c}</li>`).join('');
    this.dom.refImg.src = ex.image;
    this.dom.refImg.alt = ex.name;

    // Faza pill
    const phaseMeta = {
      prep: { text: 'PRZYGOTOWANIE', cls: 'phase-prep' },
      work: { text: 'ĆWICZENIE', cls: 'phase-work' },
      rest: { text: 'ODPOCZYNEK', cls: 'phase-rest' },
      switch: { text: 'ZMIANA STRONY', cls: 'phase-switch' },
    }[step.phase] || { text: 'ĆWICZENIE', cls: 'phase-work' };

    this.dom.timerPhasePill.textContent = phaseMeta.text;
    this.dom.timerPhasePill.className = `phase-pill ${phaseMeta.cls}`;

    this.updateTimerDisplay();
    this.renderQueue();
  }

  updateTimerDisplay() {
    const step = this.currentStep;
    const rem = Math.max(0, step.duration - this.stepElapsed);
    this.dom.timerDigits.textContent = formatTime(rem);

    // Pierścień SVG (r = 58 -> obwód ≈ 364.42)
    const circum = 364.42;
    const frac = Math.min(1, this.stepElapsed / Math.max(0.01, step.duration));
    this.dom.timerRing.style.strokeDashoffset = (circum * (1 - frac)).toFixed(2);

    const ringColor =
      step.phase === 'work' ? '#10B981' :
      step.phase === 'switch' ? '#F59E0B' :
      step.phase === 'rest' ? '#0D9488' : '#64748B';
    this.dom.timerRing.style.stroke = ringColor;

    // Całkowity postęp treningu
    const totalDur = this.steps.reduce((a, s) => a + s.duration, 0);
    const doneBefore = this.steps.slice(0, this.stepIdx).reduce((a, s) => a + s.duration, 0);
    const doneNow = Math.min(totalDur, doneBefore + this.stepElapsed);
    const pct = totalDur > 0 ? (doneNow / totalDur) * 100 : 0;

    this.dom.overallBar.style.width = `${pct.toFixed(1)}%`;
    this.dom.overallText.textContent = `Krok ${this.stepIdx + 1} z ${this.steps.length}`;
    this.dom.remainingText.textContent = `Pozostało ${formatTime(totalDur - doneNow)}`;
  }

  tickTimer(nowMs) {
    if (!this.running) return;
    if (this.lastTickTs == null) {
      this.lastTickTs = nowMs;
      return;
    }
    const dt = Math.min(0.25, (nowMs - this.lastTickTs) / 1000);
    this.lastTickTs = nowMs;

    this.stepElapsed += dt;
    this.totalElapsed += dt;

    const step = this.currentStep;
    const remSec = Math.ceil(step.duration - this.stepElapsed);

    // Delikatne odliczanie 3-2-1
    if (remSec <= 3 && remSec >= 1 && remSec !== this.lastCountSec) {
      this.lastCountSec = remSec;
      if (this.settings.soundOn) this.sound.tick();
    }

    // Delikatny sygnał oddechu w 90/90 (co 4 s / 6 s)
    if (step.exerciseId === 'pos_90_90' && step.phase === 'work') {
      const cycle = this.totalElapsed % 10;
      const half = cycle < 4 ? 'in' : 'out';
      if (half !== this.lastBreathHalf) {
        this.lastBreathHalf = half;
        if (this.settings.soundOn && this.stepElapsed > 1) {
          this.sound.breathCue(half === 'in');
        }
      }
    }

    if (this.stepElapsed >= step.duration) {
      this.goToStep(this.stepIdx + 1, true);
    } else {
      this.updateTimerDisplay();
    }
  }

  startAnimationLoop() {
    this.animator.start((wallTime) => {
      this.tickTimer(performance.now());
      const step = this.currentStep;
      return {
        exerciseId: step.exerciseId,
        running: this.running,
        phase: this.running ? step.phase : (step.phase === 'work' ? 'prep' : step.phase),
        elapsedInStep: this.stepElapsed,
        stepDuration: step.duration,
        totalElapsed: this.totalElapsed,
        side: step.side,
        sidePlankMode: this.settings.sidePlankMode,
        wallTime,
      };
    });
  }

  bindEvents() {
    this.dom.btnPlay.addEventListener('click', () => this.togglePlay());
    this.dom.btnPrev.addEventListener('click', () => this.goToStep(this.stepIdx - 1, this.running));
    this.dom.btnNext.addEventListener('click', () => this.goToStep(this.stepIdx + 1, this.running));
    this.dom.btnRestart.addEventListener('click', () => {
      const firstOfEx = this.steps.findIndex((s) => s.exerciseId === this.currentStep.exerciseId);
      this.goToStep(firstOfEx >= 0 ? firstOfEx : 0, this.running);
    });

    this.dom.modeFullBtn.addEventListener('click', () => {
      this.settings.mode = 'full';
      this.saveSettings();
      this.rebuildWorkout(null, false);
    });

    this.dom.modeResetBtn.addEventListener('click', () => {
      this.settings.mode = 'reset';
      this.saveSettings();
      this.rebuildWorkout(null, false);
    });

    this.dom.toggleHudBtn.addEventListener('click', () => {
      const next = !this.animator.showHud;
      this.animator.setHudVisible(next);
      this.dom.toggleHudBtn.textContent = next ? '🎯 Linie osi: WŁ.' : '🎯 Linie osi: WYŁ.';
      this.dom.toggleHudBtn.classList.toggle('is-off', !next);
    });

    this.dom.toggleViewBtn.addEventListener('click', () => {
      this.viewMode = this.viewMode === 'anim' ? 'ref' : 'anim';
      const showRef = this.viewMode === 'ref';
      this.dom.svgStage.style.display = showRef ? 'none' : 'block';
      this.dom.refCard.style.display = showRef ? 'flex' : 'none';
      this.dom.toggleViewBtn.textContent = showRef ? '🎬 Animacja studyjna' : '🖼️ Plansza ✓ / ✗ z manualu';
    });

    this.dom.btnSound.addEventListener('click', () => {
      this.settings.soundOn = !this.settings.soundOn;
      this.saveSettings();
      this.applyTheme();
    });

    this.dom.btnVoice.addEventListener('click', () => {
      this.settings.voiceOn = !this.settings.voiceOn;
      if (!this.settings.voiceOn) this.voice.stop();
      this.saveSettings();
      this.applyTheme();
    });

    this.dom.btnTheme.addEventListener('click', () => {
      this.settings.darkTheme = !this.settings.darkTheme;
      this.saveSettings();
      this.applyTheme();
    });

    // Kliknięcie ćwiczenia w kolejce
    this.dom.queueList.addEventListener('click', (e) => {
      const btn = e.target.closest('.queue-item');
      if (!btn) return;
      this.jumpToExercise(btn.dataset.ex);
    });

    // Modal ustawień
    this.dom.btnSettings.addEventListener('click', () => {
      this.dom.selPyramid.value = this.settings.pyramid;
      this.dom.selHold.value = String(this.settings.holdSec);
      this.dom.selDecomp.value = String(this.settings.decompressionMin);
      this.dom.selSidePlank.value = this.settings.sidePlankMode;
      this.dom.selVoice.value = this.settings.voiceProfile || 'marek';
      this.dom.settingsModal.classList.add('open');
    });

    document.getElementById('settings-save').addEventListener('click', () => {
      this.settings.pyramid = this.dom.selPyramid.value;
      this.settings.holdSec = Number(this.dom.selHold.value);
      this.settings.decompressionMin = Number(this.dom.selDecomp.value);
      this.settings.sidePlankMode = this.dom.selSidePlank.value;
      this.settings.voiceProfile = this.dom.selVoice.value;
      this.voice.setProfile(this.settings.voiceProfile);
      this.saveSettings();
      this.applyTheme();
      this.dom.settingsModal.classList.remove('open');
      this.rebuildWorkout(this.singleExerciseId, false);
    });

    // Modal bezpieczeństwa ("Czuję ból")
    this.dom.btnPain.addEventListener('click', () => {
      this.pause(true);
      this.dom.painModal.classList.add('open');
    });

    document.getElementById('pain-skip').addEventListener('click', () => {
      this.dom.painModal.classList.remove('open');
      this.skipCurrentExercise();
    });

    // Zamykanie modali
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.remove('open');
      });
    });

    // Ocena komfortu po treningu
    document.querySelectorAll('[data-comfort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.recordSession(Number(btn.dataset.comfort));
      });
    });

    // Skróty klawiszowe (wygodne z maty)
    window.addEventListener('keydown', (e) => {
      if (e.target.matches('input, select, textarea')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        this.togglePlay();
      } else if (e.code === 'ArrowRight') {
        this.goToStep(this.stepIdx + 1, this.running);
      } else if (e.code === 'ArrowLeft') {
        this.goToStep(this.stepIdx - 1, this.running);
      } else if (e.key.toLowerCase() === 'r') {
        this.dom.btnRestart.click();
      } else if (e.key.toLowerCase() === 'v') {
        this.dom.toggleViewBtn.click();
      }
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  new RehabApp();
});
