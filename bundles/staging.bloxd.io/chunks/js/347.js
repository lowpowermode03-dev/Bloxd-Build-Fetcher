export const id = 347;
export const ids = [347];
export const modules = {
  44120: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi
    });
    var ei = Ui(1891),
      Ri = Ui(864);

    function Wi() {
      return Date.now() - performance.now()
    }
    class mi {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Wi(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, Ri.e)(), this.webView = "undefined" !== typeof navigator && (0, ei.f)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = ii => {
          for (const ui of ii) this.viewChanges.push([ui.time, ui.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const ii = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, ii - this.lastTimerMs), this.lastTimerMs = ii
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
          const ii = document.createElement("div");
          ii.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", ii.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(ii), this.viewSentinel = ii, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(ii)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ri = ii ? this.rafs - 1 : this.rafs;
        return function(ii) {
          let ui = 0 === ii.rafs ? "raf:none" : "raf:some";
          return ui += ii.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", ii.held > 0 && (ui += " pace:held"), ii.heldRunMs > 1e4 && (ui += " pace:stalled"), ii.blurred && (ui += " blur"), ii.resumed && (ui += " resumed"), ii.embedded && (ui += " embedded"), ii.offscreen && (ui += " offscreen"), ii.clockGainMs > 2e3 && (ui += " clockjump"), ii.webView && (ui += " wv"), ii.linkRead && (ui += " links:read"), ii.joinEarly && (ui += " join:early"), ui
        }({
          clockGainMs: Wi() - this.startClockOffsetMs,
          rafs: Ri,
          longestTimerGapMs: this.seenTimers(ui).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === Ri ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(ui),
          webView: this.webView,
          linkRead: Ui >= this.startMs && Ui <= ui,
          joinEarly: ei
        })
      }
      seenTimers(ii) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, ii - this.lastTimerMs)
        }
      }
      seen(ii) {
        return {
          spanMs: Math.max(ii - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(ii)
        }
      }
      restart(ii) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = ii, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = ii, this.startClockOffsetMs = Wi(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var ii, ui;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (ii = this.viewObserver) || void 0 === ii || ii.disconnect(), this.viewObserver = null, null === (ui = this.viewSentinel) || void 0 === ui || ui.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(ii) {
        let ui = !0;
        for (const [Ui, ei] of this.viewChanges)
          if (Ui <= this.startMs + 1e3) ui = ei;
          else if (Ui <= ii - 1e3 && !ei) return !0;
        return !ui
      }
    }
  },
  44154: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    let ei = Number.NEGATIVE_INFINITY;

    function Ri() {
      ei = performance.now()
    }

    function Wi(ii, ui) {
      return ui - ei <= ii
    }
  },
  44111: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      stop: () => ei,
      fade: () => ei,
      rate: () => ei,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ei,
      setPannerAttr: () => ei,
      setPosition: () => ei,
      setMuffle: () => ei
    }
  },
  44158: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => vi,
      i: () => Ii,
      l: () => Gi
    });
    var ei = Ui(8128),
      Ri = Ui(4500),
      Wi = Ui(7912);
    let mi = !1,
      li = !1;

    function Gi(ii) {
      mi = !0;
      try {
        ii()
      } finally {
        mi = !1
      }
    }

    function Ii(ii, ui) {
      if (mi) return !1;
      switch (ii) {
        case ei.bb.MouseDown:
        case ei.bb.MouseUp:
        case ei.bb.TouchStart:
        case ei.bb.TouchEnd:
        case ei.bb.TouchCancel:
        case ei.bb.TouchButton:
          return !0;
        case ei.bb.KeyDown:
        case ei.bb.KeyUp:
          return 0 === (ui & Ri.c.Repeat) && !(0, Wi.c)(document.activeElement);
        default:
          return !1
      }
    }

    function vi(ii) {
      li || (li = !0, queueMicrotask((() => {
        li = !1, ii()
      })))
    }
  },
  44262: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => ei
    });
    const ei = 2e3
  },
  44264: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => Wi,
      k: () => Ri
    });
    let ei = null;

    function Ri(ii) {
      ei = ii
    }

    function Wi(ii) {
      ei === ii && (ei = null)
    }

    function mi() {
      var ii;
      null === (ii = ei) || void 0 === ii || ii()
    }
  },
  44124: (ii, ui, Ui) => {
    function ei(ii, ui) {
      if (!Object.prototype.hasOwnProperty.call(ii, ui)) throw new TypeError("attempted to use private field on non-instance");
      return ii
    }
    Ui.d(ui, {
      e: () => ei
    })
  },
  44132: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = 0;

    function Ri(ii) {
      return "__private_" + ei++ + "_" + ii
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);