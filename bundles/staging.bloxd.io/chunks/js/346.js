export const id = 346;
export const ids = [346];
export const modules = {
  44111: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(1800),
      XI = eI(844);

    function aI() {
      return Date.now() - performance.now()
    }
    class KI {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = aI(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, XI.g)(), this.webView = "undefined" !== typeof navigator && (0, AI.j)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = II => {
          for (const LI of II) this.viewChanges.push([LI.time, LI.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const II = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, II - this.lastTimerMs), this.lastTimerMs = II
        }, this.onBlur = () => {
          this.focused = !1, this.blurred = !0
        }, this.onFocus = () => {
          this.focused = !0
        }, this.onLifecycle = () => {
          this.resumed = !0
        }
      }
      watch() {
        if (!this.watching && (this.watching = !0, this.focused = document.hasFocus(), window.addEventListener("blur", this.onBlur), window.addEventListener("focus", this.onFocus), document.addEventListener("freeze", this.onLifecycle), document.addEventListener("resume", this.onLifecycle), "undefined" !== typeof IntersectionObserver)) {
          const II = document.createElement("div");
          II.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", II.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(II), this.viewSentinel = II, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(II)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const XI = II ? this.rafs - 1 : this.rafs;
        return function(II) {
          let LI = 0 === II.rafs ? "raf:none" : "raf:some";
          return LI += II.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", II.held > 0 && (LI += " pace:held"), II.heldRunMs > 1e4 && (LI += " pace:stalled"), II.blurred && (LI += " blur"), II.resumed && (LI += " resumed"), II.embedded && (LI += " embedded"), II.offscreen && (LI += " offscreen"), II.clockGainMs > 2e3 && (LI += " clockjump"), II.webView && (LI += " wv"), II.linkRead && (LI += " links:read"), II.joinEarly && (LI += " join:early"), LI
        }({
          clockGainMs: aI() - this.startClockOffsetMs,
          rafs: XI,
          longestTimerGapMs: this.seenTimers(LI).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === XI ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(LI),
          webView: this.webView,
          linkRead: eI >= this.startMs && eI <= LI,
          joinEarly: AI
        })
      }
      seenTimers(II) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, II - this.lastTimerMs)
        }
      }
      seen(II) {
        return {
          spanMs: Math.max(II - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(II)
        }
      }
      restart(II) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = II, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = II, this.startClockOffsetMs = aI(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var II, LI;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (II = this.viewObserver) || void 0 === II || II.disconnect(), this.viewObserver = null, null === (LI = this.viewSentinel) || void 0 === LI || LI.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(II) {
        let LI = !0;
        for (const [eI, AI] of this.viewChanges)
          if (eI <= this.startMs + 1e3) LI = AI;
          else if (eI <= II - 1e3 && !AI) return !0;
        return !LI
      }
    }
  },
  44134: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      g: () => aI
    });
    let AI = Number.NEGATIVE_INFINITY;

    function XI() {
      AI = performance.now()
    }

    function aI(II, LI) {
      return LI - AI <= II
    }
  },
  44105: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = {
      stop: () => AI,
      fade: () => AI,
      rate: () => AI,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => AI,
      setPannerAttr: () => AI,
      setPosition: () => AI,
      setMuffle: () => AI
    }
  },
  44142: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => GI,
      j: () => fI
    });
    var AI = eI(7679),
      XI = eI(4100),
      aI = eI(7548);
    let KI = !1,
      SI = !1;

    function fI(II) {
      KI = !0;
      try {
        II()
      } finally {
        KI = !1
      }
    }

    function GI(II, LI) {
      if (KI) return !1;
      switch (II) {
        case AI.S.MouseDown:
        case AI.S.MouseUp:
        case AI.S.TouchStart:
        case AI.S.TouchEnd:
        case AI.S.TouchCancel:
        case AI.S.TouchButton:
          return !0;
        case AI.S.KeyDown:
        case AI.S.KeyUp:
          return 0 === (LI & XI.f.Repeat) && !(0, aI.i)(document.activeElement);
        default:
          return !1
      }
    }

    function uI(II) {
      SI || (SI = !0, queueMicrotask((() => {
        SI = !1, II()
      })))
    }
  },
  44256: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI
    });
    const AI = 2e3
  },
  44260: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => aI,
      h: () => XI
    });
    let AI = null;

    function XI(II) {
      AI = II
    }

    function aI(II) {
      AI === II && (AI = null)
    }

    function KI() {
      var II;
      null === (II = AI) || void 0 === II || II()
    }
  },
  44115: (II, LI, eI) => {
    function AI(II, LI) {
      if (!Object.prototype.hasOwnProperty.call(II, LI)) throw new TypeError("attempted to use private field on non-instance");
      return II
    }
    eI.d(LI, {
      e: () => AI
    })
  },
  44121: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = 0;

    function XI(II) {
      return "__private_" + AI++ + "_" + II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);