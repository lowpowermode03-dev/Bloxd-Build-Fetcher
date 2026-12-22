export const id = 346;
export const ids = [346];
export const modules = {
  44169: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk
    });
    var Qk = Gk(1858),
      hk = Gk(862);

    function ck() {
      return Date.now() - performance.now()
    }
    class xk {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = ck(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, hk.f)(), this.webView = "undefined" !== typeof navigator && (0, Qk.f)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = kk => {
          for (const mk of kk) this.viewChanges.push([mk.time, mk.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const kk = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, kk - this.lastTimerMs), this.lastTimerMs = kk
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
          const kk = document.createElement("div");
          kk.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", kk.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(kk), this.viewSentinel = kk, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(kk)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const hk = kk ? this.rafs - 1 : this.rafs;
        return function(kk) {
          let mk = 0 === kk.rafs ? "raf:none" : "raf:some";
          return mk += kk.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", kk.held > 0 && (mk += " pace:held"), kk.heldRunMs > 1e4 && (mk += " pace:stalled"), kk.blurred && (mk += " blur"), kk.resumed && (mk += " resumed"), kk.embedded && (mk += " embedded"), kk.offscreen && (mk += " offscreen"), kk.clockGainMs > 2e3 && (mk += " clockjump"), kk.webView && (mk += " wv"), kk.linkRead && (mk += " links:read"), kk.joinEarly && (mk += " join:early"), mk
        }({
          clockGainMs: ck() - this.startClockOffsetMs,
          rafs: hk,
          longestTimerGapMs: this.seenTimers(mk).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === hk ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(mk),
          webView: this.webView,
          linkRead: Gk >= this.startMs && Gk <= mk,
          joinEarly: Qk
        })
      }
      seenTimers(kk) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, kk - this.lastTimerMs)
        }
      }
      seen(kk) {
        return {
          spanMs: Math.max(kk - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(kk)
        }
      }
      restart(kk) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = kk, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = kk, this.startClockOffsetMs = ck(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var kk, mk;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (kk = this.viewObserver) || void 0 === kk || kk.disconnect(), this.viewObserver = null, null === (mk = this.viewSentinel) || void 0 === mk || mk.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(kk) {
        let mk = !0;
        for (const [Gk, Qk] of this.viewChanges)
          if (Gk <= this.startMs + 1e3) mk = Qk;
          else if (Gk <= kk - 1e3 && !Qk) return !0;
        return !mk
      }
    }
  },
  44192: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      d: () => ck
    });
    let Qk = Number.NEGATIVE_INFINITY;

    function hk() {
      Qk = performance.now()
    }

    function ck(kk, mk) {
      return mk - Qk <= kk
    }
  },
  44162: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
      stop: () => Qk,
      fade: () => Qk,
      rate: () => Qk,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Qk,
      setPannerAttr: () => Qk,
      setPosition: () => Qk,
      setMuffle: () => Qk
    }
  },
  44199: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => dk,
      k: () => Jk
    });
    var Qk = Gk(7791),
      hk = Gk(4210),
      ck = Gk(7637);
    let xk = !1,
      Hk = !1;

    function Jk(kk) {
      xk = !0;
      try {
        kk()
      } finally {
        xk = !1
      }
    }

    function dk(kk, mk) {
      if (xk) return !1;
      switch (kk) {
        case Qk.T.MouseDown:
        case Qk.T.MouseUp:
        case Qk.T.TouchStart:
        case Qk.T.TouchEnd:
        case Qk.T.TouchCancel:
        case Qk.T.TouchButton:
          return !0;
        case Qk.T.KeyDown:
        case Qk.T.KeyUp:
          return 0 === (mk & hk.g.Repeat) && !(0, ck.f)(document.activeElement);
        default:
          return !1
      }
    }

    function Zk(kk) {
      Hk || (Hk = !0, queueMicrotask((() => {
        Hk = !1, kk()
      })))
    }
  },
  44298: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = 2e3
  },
  44306: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      e: () => ck,
      h: () => hk
    });
    let Qk = null;

    function hk(kk) {
      Qk = kk
    }

    function ck(kk) {
      Qk === kk && (Qk = null)
    }

    function xk() {
      var kk;
      null === (kk = Qk) || void 0 === kk || kk()
    }
  },
  44174: (kk, mk, Gk) => {
    function Qk(kk, mk) {
      if (!Object.prototype.hasOwnProperty.call(kk, mk)) throw new TypeError("attempted to use private field on non-instance");
      return kk
    }
    Gk.d(mk, {
      d: () => Qk
    })
  },
  44176: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk
    });
    var Qk = 0;

    function hk(kk) {
      return "__private_" + Qk++ + "_" + kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);