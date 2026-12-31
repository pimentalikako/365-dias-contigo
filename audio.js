/* ==========================================================================
   365 DIAS CONTIGO — Motor de áudio suave e opcional
   --------------------------------------------------------------------------
   Cria uma melodia noturna delicada (estilo piano/caixa de música com eco)
   usando apenas Web Audio API — zero ficheiros externos necessários!
   Também suporta um ficheiro MP3 personalizado via `CONFIG.musica.urlAudio`.
   Inclui efeitos sonoros muito subtis para abrir cartas, estrelas e cartões.
   ========================================================================== */

(function () {
  class AmbientSound {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.delayNode = null;
      this.feedbackGain = null;
      this.reverbFilter = null;
      this.isPlaying = false;
      this.melodyTimer = null;
      this.step = 0;
      this.customAudio = null;
      this.userVolume = (window.CONFIG?.musica?.volume ?? 0.32);
      this.unlocked = false;
    }

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === "suspended") {
          this.ctx.resume().catch(() => {});
        }
        return this.ctx;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      // Suave efeito de sala / eco etéreo para soar como caixa de música à noite
      this.delayNode = this.ctx.createDelay(1.2);
      this.delayNode.delayTime.value = 0.42;

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.value = 0.34;

      this.reverbFilter = this.ctx.createBiquadFilter();
      this.reverbFilter.type = "lowpass";
      this.reverbFilter.frequency.value = 1850;

      this.masterGain.connect(this.ctx.destination);
      this.masterGain.connect(this.delayNode);
      this.delayNode.connect(this.reverbFilter);
      this.reverbFilter.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.reverbFilter.connect(this.ctx.destination);

      this.unlocked = true;
      return this.ctx;
    }

    playSoftNote(freq, duration = 2.6, gainLevel = 0.12, type = "sine") {
      const ctx = this.ctx;
      if (!ctx || !this.masterGain) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      // Subtil harmónica superior para brilho delicado de celesta/piano
      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.value = 0.12;

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(2200, now);
      filter.frequency.exponentialRampToValueAtTime(620, now + duration);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(gainLevel, now + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + duration + 0.08);
      overtone.stop(now + duration + 0.08);
    }

    scheduleNextBar() {
      if (!this.isPlaying) return;

      // Progressão romântica noturna: Fmaj7 -> Dm9 -> Bbmaj7 -> C6(add9)
      const chords = [
        { bass: 174.61, arp: [349.23, 440.0, 523.25, 659.25] }, // Fmaj7
        { bass: 146.83, arp: [329.63, 392.0, 440.0, 523.25] }, // Dm9
        { bass: 116.54, arp: [293.66, 349.23, 440.0, 523.25] }, // Bbmaj7
        { bass: 130.81, arp: [293.66, 329.63, 392.0, 523.25] }, // C6/9
      ];

      const melodyPhrases = [
        [659.25, null, 587.33, 523.25],
        [440.0, null, 523.25, 659.25],
        [587.33, null, 523.25, 440.0],
        [392.0, null, 440.0, 523.25],
      ];

      const barIndex = this.step % chords.length;
      const chord = chords[barIndex];
      const phrase = melodyPhrases[barIndex];

      // Baixo muito suave a cada compasso
      this.playSoftNote(chord.bass, 5.2, 0.14, "sine");

      const beatMs = 980;
      chord.arp.forEach((freq, i) => {
        const t = window.setTimeout(() => {
          if (!this.isPlaying) return;
          this.playSoftNote(freq, 2.8, 0.068, "sine");
        }, i * beatMs + (i % 2 ? 30 : 0));
        this._pending = this._pending || [];
        this._pending.push(t);
      });

      phrase.forEach((freq, i) => {
        if (!freq) return;
        const t = window.setTimeout(() => {
          if (!this.isPlaying) return;
          // Ligeira variação orgânica de tempo
          this.playSoftNote(freq, 3.1, 0.075, "sine");
        }, i * beatMs + 420);
        this._pending.push(t);
      });

      this.step += 1;
      this.melodyTimer = window.setTimeout(() => this.scheduleNextBar(), beatMs * 4.2);
    }

    start() {
      const customUrl = (window.CONFIG?.musica?.urlAudio || "").trim();

      if (customUrl) {
        if (!this.customAudio) {
          this.customAudio = new Audio(customUrl);
          this.customAudio.loop = true;
          this.customAudio.volume = Math.max(0, Math.min(1, this.userVolume));
        }
        this.customAudio
          .play()
          .then(() => {
            this.isPlaying = true;
            this.emitState();
          })
          .catch(() => {
            // Fallback elegante para a melodia integrada se o ficheiro não existir
            this.startSynth();
          });
        return;
      }

      this.startSynth();
    }

    startSynth() {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;

      this.isPlaying = true;
      const now = ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.linearRampToValueAtTime(this.userVolume * 0.72, now + 1.8);

      if (this.melodyTimer) window.clearTimeout(this.melodyTimer);
      this.scheduleNextBar();
      this.emitState();
    }

    stop() {
      this.isPlaying = false;
      if (this.melodyTimer) {
        window.clearTimeout(this.melodyTimer);
        this.melodyTimer = null;
      }
      if (this._pending?.length) {
        this._pending.forEach((id) => window.clearTimeout(id));
        this._pending = [];
      }
      if (this.customAudio) {
        this.customAudio.pause();
      }
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.65);
      }
      this.emitState();
    }

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
      return this.isPlaying;
    }

    emitState() {
      window.dispatchEvent(
        new CustomEvent("ambient-sound-change", { detail: { playing: this.isPlaying } })
      );
    }

    /* Efeitos sonoros delicados e opcionais (só tocam se o áudio estiver ativo) */
    chime(kind = "soft") {
      if (!this.isPlaying || !this.ctx) return;

      const presets = {
        soft: [523.25, 659.25],
        star: [659.25, 880.0, 1046.5],
        card: [440.0, 523.25],
        envelope: [392.0, 493.88, 659.25],
        secret: [523.25, 659.25, 783.99, 1046.5],
        wish: [440.0, 554.37, 659.25, 880.0],
        quiz: [587.33, 739.99],
      };
      const notes = presets[kind] || presets.soft;

      notes.forEach((freq, i) => {
        window.setTimeout(() => {
          this.playSoftNote(freq, 1.9, kind === "star" ? 0.085 : 0.06, "sine");
        }, i * 85);
      });
    }
  }

  window.ambientSound = new AmbientSound();
})();
