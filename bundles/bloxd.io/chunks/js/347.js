export const id = 347;
export const ids = [347];
export const modules = {
  44190: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(1857),
      St = Bt(883);

    function Nt() {
      return Date.now() - performance.now()
    }
    class gt {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = Nt(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, St.h)(), this.webView = "undefined" !== typeof navigator && (0, kt.l)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = tt => {
          for (const rt of tt) this.viewChanges.push([rt.time, rt.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const tt = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, tt - this.lastTimerMs), this.lastTimerMs = tt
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
          const tt = document.createElement("div");
          tt.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", tt.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(tt), this.viewSentinel = tt, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(tt)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const St = tt ? this.rafs - 1 : this.rafs;
        return function(tt) {
          let rt = 0 === tt.rafs ? "raf:none" : "raf:some";
          return rt += tt.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", tt.held > 0 && (rt += " pace:held"), tt.heldRunMs > 1e4 && (rt += " pace:stalled"), tt.blurred && (rt += " blur"), tt.resumed && (rt += " resumed"), tt.embedded && (rt += " embedded"), tt.offscreen && (rt += " offscreen"), tt.clockGainMs > 2e3 && (rt += " clockjump"), tt.webView && (rt += " wv"), tt.linkRead && (rt += " links:read"), tt.joinEarly && (rt += " join:early"), rt
        }({
          clockGainMs: Nt() - this.startClockOffsetMs,
          rafs: St,
          longestTimerGapMs: this.seenTimers(rt).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === St ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(rt),
          webView: this.webView,
          linkRead: Bt >= this.startMs && Bt <= rt,
          joinEarly: kt
        })
      }
      seenTimers(tt) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, tt - this.lastTimerMs)
        }
      }
      seen(tt) {
        return {
          spanMs: Math.max(tt - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(tt)
        }
      }
      restart(tt) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = tt, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = tt, this.startClockOffsetMs = Nt(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var tt, rt;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (tt = this.viewObserver) || void 0 === tt || tt.disconnect(), this.viewObserver = null, null === (rt = this.viewSentinel) || void 0 === rt || rt.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(tt) {
        let rt = !0;
        for (const [Bt, kt] of this.viewChanges)
          if (Bt <= this.startMs + 1e3) rt = kt;
          else if (Bt <= tt - 1e3 && !kt) return !0;
        return !rt
      }
    }
  },
  44220: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => St,
      g: () => Nt
    });
    let kt = Number.NEGATIVE_INFINITY;

    function St() {
      kt = performance.now()
    }

    function Nt(tt, rt) {
      return rt - kt <= tt
    }
  },
  44188: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt
    });
    const kt = {
      stop: () => kt,
      fade: () => kt,
      rate: () => kt,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => kt,
      setPannerAttr: () => kt,
      setPosition: () => kt,
      setMuffle: () => kt
    }
  },
  44223: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => dt,
      f: () => Dt,
      i: () => Yt
    });
    var kt = Bt(8095),
      St = Bt(4381),
      Nt = Bt(7870);
    let gt = !1,
      Lt = !1;

    function Yt(tt) {
      gt = !0;
      try {
        tt()
      } finally {
        gt = !1
      }
    }

    function Dt(tt, rt) {
      if (gt) return !1;
      switch (tt) {
        case kt.ab.MouseDown:
        case kt.ab.MouseUp:
        case kt.ab.TouchStart:
        case kt.ab.TouchEnd:
        case kt.ab.TouchCancel:
        case kt.ab.TouchButton:
          return !0;
        case kt.ab.KeyDown:
        case kt.ab.KeyUp:
          return 0 === (rt & St.f.Repeat) && !(0, Nt.d)(document.activeElement);
        default:
          return !1
      }
    }

    function dt(tt) {
      Lt || (Lt = !0, queueMicrotask((() => {
        Lt = !1, tt()
      })))
    }
  },
  44337: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt
    });
    const kt = 2e3
  },
  44345: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt,
      f: () => St
    });
    let kt = null;

    function St(tt) {
      kt = tt
    }

    function Nt(tt) {
      kt === tt && (kt = null)
    }

    function gt() {
      var tt;
      null === (tt = kt) || void 0 === tt || tt()
    }
  },
  44192: (tt, rt, Bt) => {
    function kt(tt, rt) {
      if (!Object.prototype.hasOwnProperty.call(tt, rt)) throw new TypeError("attempted to use private field on non-instance");
      return tt
    }
    Bt.d(rt, {
      d: () => kt
    })
  },
  44199: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = 0;

    function St(tt) {
      return "__private_" + kt++ + "_" + tt
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);