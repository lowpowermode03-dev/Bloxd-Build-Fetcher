export const id = 345;
export const ids = [345];
export const modules = {
  44150: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV
    });
    var kV = FV(1930),
      iV = FV(897);

    function lV() {
      return Date.now() - performance.now()
    }
    class fV {
      constructor() {
        this.rafs = 0, this.held = 0, this.heldAtRaf = -1, this.heldRunStartMs = 0, this.startMs = performance.now(), this.startClockOffsetMs = lV(), this.focused = !0, this.blurred = !1, this.resumed = !1, this.viewChanges = [], this.viewObserver = null, this.viewSentinel = null, this.embedded = (0, iV.g)(), this.webView = "undefined" !== typeof navigator && (0, kV.h)(navigator.userAgent), this.timers = 0, this.lastTimerMs = this.startMs, this.longestTimerGapMs = 0, this.heartbeat = null, this.watching = !1, this.onView = VV => {
          for (const GV of VV) this.viewChanges.push([GV.time, GV.isIntersecting]);
          this.viewChanges.length > 8 && this.viewChanges.splice(0, this.viewChanges.length - 8)
        }, this.onHeartbeat = () => {
          const VV = performance.now();
          this.timers++, this.longestTimerGapMs = Math.max(this.longestTimerGapMs, VV - this.lastTimerMs), this.lastTimerMs = VV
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
          const VV = document.createElement("div");
          VV.style.cssText = "position:fixed;inset:0;visibility:hidden;pointer-events:none;z-index:-1", VV.setAttribute("aria-hidden", "true"), document.documentElement.appendChild(VV), this.viewSentinel = VV, this.viewObserver = new IntersectionObserver(this.onView), this.viewObserver.observe(VV)
        }
      }
      animationFrame() {
        this.rafs++
      }
      paced() {
        (0 === this.held || this.heldAtRaf < this.rafs - 1) && (this.heldRunStartMs = 1 === this.rafs ? this.startMs : performance.now()), this.held++, this.heldAtRaf = this.rafs
      }
      words(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
          kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const iV = VV ? this.rafs - 1 : this.rafs;
        return function(VV) {
          let GV = 0 === VV.rafs ? "raf:none" : "raf:some";
          return GV += VV.longestTimerGapMs > 2e3 ? " timers:stopped" : " timers:ran", VV.held > 0 && (GV += " pace:held"), VV.heldRunMs > 1e4 && (GV += " pace:stalled"), VV.blurred && (GV += " blur"), VV.resumed && (GV += " resumed"), VV.embedded && (GV += " embedded"), VV.offscreen && (GV += " offscreen"), VV.clockGainMs > 2e3 && (GV += " clockjump"), VV.webView && (GV += " wv"), VV.linkRead && (GV += " links:read"), VV.joinEarly && (GV += " join:early"), GV
        }({
          clockGainMs: lV() - this.startClockOffsetMs,
          rafs: iV,
          longestTimerGapMs: this.seenTimers(GV).longestGapMs,
          held: this.held,
          heldRunMs: this.held > 0 && this.heldAtRaf === iV ? performance.now() - this.heldRunStartMs : 0,
          blurred: this.blurred,
          resumed: this.resumed,
          embedded: this.embedded,
          offscreen: this.offscreenIn(GV),
          webView: this.webView,
          linkRead: FV >= this.startMs && FV <= GV,
          joinEarly: kV
        })
      }
      seenTimers(VV) {
        return {
          timers: this.timers,
          longestGapMs: Math.max(this.longestTimerGapMs, VV - this.lastTimerMs)
        }
      }
      seen(VV) {
        return {
          spanMs: Math.max(VV - this.startMs, 0),
          rafs: this.rafs,
          ...this.seenTimers(VV)
        }
      }
      restart(VV) {
        this.watch(), this.rafs = 0, this.timers = 0, this.lastTimerMs = VV, this.longestTimerGapMs = 0, this.heartbeat ??= setInterval(this.onHeartbeat, 250), this.held = 0, this.heldAtRaf = -1, this.startMs = VV, this.startClockOffsetMs = lV(), this.blurred = !this.focused, this.resumed = !1
      }
      pause() {
        null !== this.heartbeat && (clearInterval(this.heartbeat), this.heartbeat = null)
      }
      stop() {
        var VV, GV;
        this.pause(), this.watching && (this.watching = !1, window.removeEventListener("blur", this.onBlur), window.removeEventListener("focus", this.onFocus), document.removeEventListener("freeze", this.onLifecycle), document.removeEventListener("resume", this.onLifecycle), null === (VV = this.viewObserver) || void 0 === VV || VV.disconnect(), this.viewObserver = null, null === (GV = this.viewSentinel) || void 0 === GV || GV.remove(), this.viewSentinel = null, this.viewChanges.length = 0)
      }
      offscreenIn(VV) {
        let GV = !0;
        for (const [FV, kV] of this.viewChanges)
          if (FV <= this.startMs + 1e3) GV = kV;
          else if (FV <= VV - 1e3 && !kV) return !0;
        return !GV
      }
    }
  },
  44175: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      i: () => lV
    });
    let kV = Number.NEGATIVE_INFINITY;

    function iV() {
      kV = performance.now()
    }

    function lV(VV, GV) {
      return GV - kV <= VV
    }
  },
  44144: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    const kV = {
      stop: () => kV,
      fade: () => kV,
      rate: () => kV,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => kV,
      setPannerAttr: () => kV,
      setPosition: () => kV,
      setMuffle: () => kV
    }
  },
  44181: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      d: () => IV,
      h: () => yV
    });
    var kV = FV(7867),
      iV = FV(4268),
      lV = FV(7735);
    let fV = !1,
      KV = !1;

    function yV(VV) {
      fV = !0;
      try {
        VV()
      } finally {
        fV = !1
      }
    }

    function IV(VV, GV) {
      if (fV) return !1;
      switch (VV) {
        case kV.T.MouseDown:
        case kV.T.MouseUp:
        case kV.T.TouchStart:
        case kV.T.TouchEnd:
        case kV.T.TouchCancel:
        case kV.T.TouchButton:
          return !0;
        case kV.T.KeyDown:
        case kV.T.KeyUp:
          return 0 === (GV & iV.e.Repeat) && !(0, lV.i)(document.activeElement);
        default:
          return !1
      }
    }

    function dV(VV) {
      KV || (KV = !0, queueMicrotask((() => {
        KV = !1, VV()
      })))
    }
  },
  44282: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    const kV = 2e3
  },
  44286: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      h: () => lV,
      k: () => iV
    });
    let kV = null;

    function iV(VV) {
      kV = VV
    }

    function lV(VV) {
      kV === VV && (kV = null)
    }

    function fV() {
      var VV;
      null === (VV = kV) || void 0 === VV || VV()
    }
  },
  44152: (VV, GV, FV) => {
    function kV(VV, GV) {
      if (!Object.prototype.hasOwnProperty.call(VV, GV)) throw new TypeError("attempted to use private field on non-instance");
      return VV
    }
    FV.d(GV, {
      e: () => kV
    })
  },
  44155: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV
    });
    var kV = 0;

    function iV(VV) {
      return "__private_" + kV++ + "_" + VV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);