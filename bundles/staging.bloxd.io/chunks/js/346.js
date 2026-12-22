export const id = 346;
export const ids = [346];
export const modules = {
  44238: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(1877),
      VF = yF(815);

    function UF() {
      return Date.now() - performance.now()
    }
    class ZF {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = UF(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, VF.h)(), this.webView = "undefined" !== typeof navigator && (0, EF.h)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = FF => {
          for (const LF of FF) this.viewChanges.push([LF.time, LF.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const FF = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, FF - this.lastTimerMs), this.lastTimerMs = FF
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
          const FF = document.createElement("div");
          FF.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", FF.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(FF), this.viewSentinel = FF, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(FF)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const VF = FF ? this.rafs - 1 : this.rafs;
        return function(FF) {
          let LF = 0 === FF.rafs ? "raf:none" : "raf:some";
          return LF += FF.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", FF.held > 0 && (LF += " pace:held"), FF.heldRunMs > 1e4 && (LF += " pace:stalled"), FF.blurred && (LF += " blur"), FF.resumed && (LF += " resumed"), FF.embedded && (LF += " embedded"), FF.offscreen && (LF += " offscreen"), FF.clockGainMs > 2e3 && (LF += " clockjump"), FF.webView && (LF += " wv"), FF.linkRead && (LF += " links:read"), FF.joinEarly && (LF += " join:early"), LF
        }({
          clockGainMs: UF() - this.startClockOffsetMs,
          rafs: VF,
          longestTimerGapMs: this.seenTimers(LF).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === VF ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(LF),
          webView: this.webView,
          linkRead: yF >= this.startMs && yF <= LF,
          joinEarly: EF
        })
      }
      seenTimers(FF) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, FF - this.lastTimerMs)
        }
      }
      seen(FF) {
        return {
          spanMs: Math.max(FF - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(FF)
        }
      }
      restart(FF) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = FF, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = FF, this.startClockOffsetMs = UF(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var FF, LF;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (FF = this.viewObserver) || void 0 === FF || FF.disconnect(), this.viewObserver = null, null === (LF = this.viewSentinel) || void 0 === LF || LF.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(FF) {
        let LF = !0;
        for (const [yF, EF] of this.viewChanges)
          if (yF <= this.startMs + 1e3) LF = EF;
          else if (yF <= FF - 1e3 && !EF) return !0;
        return !LF
      }
    }
  },
  44273: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      f: () => UF
    });
    let EF = Number.NEGATIVE_INFINITY;

    function VF() {
      EF = performance.now()
    }

    function UF(FF, LF) {
      return LF - EF <= FF
    }
  },
  44236: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
      stop: () => EF,
      fade: () => EF,
      rate: () => EF,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => EF,
      setPannerAttr: () => EF,
      setPosition: () => EF,
      setMuffle: () => EF
    }
  },
  44276: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      i: () => HF,
      k: () => uF
    });
    var EF = yF(7760),
      VF = yF(4195),
      UF = yF(7639);
    let ZF = !1,
      pF = !1;

    function uF(FF) {
      ZF = !0;
      try {
        FF()
      } finally {
        ZF = !1
      }
    }

    function HF(FF, LF) {
      if (ZF) return !1;
      switch (FF) {
        case EF.N.MouseDown:
        case EF.N.MouseUp:
        case EF.N.TouchStart:
        case EF.N.TouchEnd:
        case EF.N.TouchCancel:
        case EF.N.TouchButton:
          return !0;
        case EF.N.KeyDown:
        case EF.N.KeyUp:
          return 0 === (LF & VF.e.Repeat) && !(0, UF.c)(document.activeElement);
        default:
          return !1
      }
    }

    function NF(FF) {
      pF || (pF = !0, queueMicrotask((() => {
        pF = !1, FF()
      })))
    }
  },
  44386: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = 2e3
  },
  44388: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      d: () => UF,
      g: () => VF
    });
    let EF = null;

    function VF(FF) {
      EF = FF
    }

    function UF(FF) {
      EF === FF && (EF = null)
    }

    function ZF() {
      var FF;
      null === (FF = EF) || void 0 === FF || FF()
    }
  },
  44241: (FF, LF, yF) => {
    function EF(FF, LF) {
      if (!Object.prototype.hasOwnProperty.call(FF, LF)) throw new TypeError("attempted to use private field on non-instance");
      return FF
    }
    yF.d(LF, {
      e: () => EF
    })
  },
  44245: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF
    });
    var EF = 0;

    function VF(FF) {
      return "__private_" + EF++ + "_" + FF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);