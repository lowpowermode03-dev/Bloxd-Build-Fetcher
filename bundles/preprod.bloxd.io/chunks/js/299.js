export const id = 299;
export const ids = [299];
export const modules = {
  42293: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => IE,
      g: () => lE,
      j: () => cE,
      m: () => CE,
      p: () => qE,
      q: () => DE
    });
    var uE = XE(86),
      OE = XE(962);
    const pE = {
      frame: EE => {
        const mE = requestAnimationFrame((() => {
          EE()
        }));
        return () => {
          cancelAnimationFrame(mE)
        }
      },
      afterFrame: EE => {
        const mE = setTimeout(EE, 0);
        return () => {
          clearTimeout(mE)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class lE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE.g,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = EE, this.page = mE, this.onHiddenMount = XE, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (EE(), () => {}) : (mE ? this.waiting.unshift(EE) : this.waiting.push(EE), this.schedule(), () => {
          const mE = this.waiting.indexOf(EE);
          mE >= 0 && (this.waiting.splice(mE, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(EE) {
        this.finishing = !0, this.allMounted.length = 0;
        const mE = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? EE() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(mE))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? mE() : this.page.afterFrame(mE)
      }
      whenAllMounted(EE) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (EE(), () => {}) : (this.allMounted.push(EE), () => {
          const mE = this.allMounted.indexOf(EE);
          mE >= 0 && this.allMounted.splice(mE, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const mE = performance.now();
        for (; this.waiting.length > 0 && EE() && (this.mountNext(), !(performance.now() - mE >= 30)););
      }
      mountWhile(EE) {
        for (; this.waiting.length > 0 && EE();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((EE => {
          this.cancelIdle = null, this.mountForTask((() => EE.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const EE = this.waiting.shift(),
          mE = !this.shown,
          XE = performance.now();
        try {
          EE()
        } finally {
          mE && this.onHiddenMount(performance.now() - XE), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const EE of this.allMounted.splice(0)) EE()
        }
      }
      stop() {
        var EE, mE, XE;
        null === (EE = this.cancelIdle) || void 0 === EE || EE.call(this), this.cancelIdle = null, null === (mE = this.cancelFrame) || void 0 === mE || mE.call(this), this.cancelFrame = null, null === (XE = this.cancelAfterFrame) || void 0 === XE || XE.call(this), this.cancelAfterFrame = null
      }
    }
    let UE = null;

    function DE(EE) {
      return UE = EE, () => {
        UE === EE && (UE = null)
      }
    }

    function qE() {
      var EE;
      null === (EE = UE) || void 0 === EE || EE.hurry()
    }

    function CE(EE) {
      null !== UE ? UE.finish(EE) : EE()
    }
    const IE = (0, uE.createContext)(null);

    function cE(EE) {
      let {
        children: mE,
        first: XE = !1
      } = EE;
      const OE = (0, uE.useContext)(IE),
        [pE, lE] = (0, uE.useState)(null === OE);
      return (0, uE.useEffect)((() => {
        if (!pE && null !== OE) return OE.request((() => {
          lE(!0)
        }), XE)
      }), [XE, pE, OE]), pE ? (0, uE.createElement)(uE.Fragment, null, mE) : null
    }
  },
  41708: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      c: () => lE,
      e: () => DE,
      f: () => qE
    });
    let uE = 0;
    const OE = new Set;

    function pE() {
      for (const EE of [...OE]) EE()
    }

    function lE(EE) {
      let mE = !0;
      uE++, 1 === uE && pE();
      const XE = () => {
        mE && (mE = !1, null === EE || void 0 === EE || EE.removeEventListener("abort", XE), uE--, 0 === uE && pE())
      };
      return null !== EE && void 0 !== EE && EE.aborted ? XE() : null === EE || void 0 === EE || EE.addEventListener("abort", XE, {
        once: !0
      }), XE
    }

    function UE(EE, mE) {
      const XE = lE(mE);
      return EE.then(XE, XE), EE
    }

    function DE() {
      return uE > 0
    }

    function qE(EE) {
      return OE.add(EE), () => {
        OE.delete(EE)
      }
    }
  },
  42074: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      e: () => pE
    });
    var uE = XE(41281);
    let OE = null;

    function pE(EE) {
      OE = EE
    }

    function lE() {
      const EE = OE;
      if (void 0 === (null === EE || void 0 === EE ? void 0 : EE.aY)) return null;
      if ((0, uE.j)(EE)) return !1;
      try {
        return EE.aY()
      } catch (mE) {
        return (0, uE.l)(EE, mE), !1
      }
    }
  },
  41116: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => bE,
      D: () => hE,
      b: () => RE,
      f: () => JE,
      j: () => sE,
      l: () => jE,
      n: () => yE,
      p: () => HE,
      q: () => TE,
      u: () => BE,
      w: () => zE,
      z: () => QE
    });
    var uE = XE(7189);
    const OE = 30,
      pE = 4,
      lE = 10,
      UE = 5,
      DE = 3;
    let qE = 0,
      CE = [],
      IE = !1,
      cE = !1,
      LE = null,
      ME = !1,
      eE = Number.NEGATIVE_INFINITY,
      AE = [],
      PE = [],
      oE = [];

    function JE() {
      0 === qE && (IE = !1, cE = !1, LE = null, ME = !1), qE++;
      let EE = !1;
      return () => {
        EE || (EE = !0, qE--)
      }
    }

    function TE() {
      var EE;
      let mE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OE,
        XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      qE + CE.length === 0 && (IE = !1);
      const uE = {
        fps: mE,
        costAware: null !== (EE = XE.costAware) && void 0 !== EE && EE
      };
      return uE.costAware && !CE.some(SE) && (PE = []), CE.push(uE), () => {
        const EE = CE.indexOf(uE);
        EE >= 0 && CE.splice(EE, 1)
      }
    }

    function yE(EE) {
      EE && !cE && (cE = !0, LE = performance.now())
    }

    function bE() {
      return LE
    }

    function HE(EE) {
      ME = EE
    }

    function hE() {
      return ME
    }

    function jE(EE) {
      IE = EE
    }

    function zE() {
      return qE > 0
    }

    function QE(EE) {
      if ((0, uE.d)(EE), qE + CE.length > 0) {
        const mE = iE() ? PE.length < DE ? 0 : Math.min(...PE) : 0;
        if (IE || EE - eE < function(EE, mE) {
            return Math.max(1e3 / EE, lE * mE)
          }(Math.min(qE > 0 ? OE : 1 / 0, ...CE.map((EE => EE.fps))), mE) - pE) return !1
      }
      return eE = EE, !0
    }

    function SE(EE) {
      return EE.costAware
    }

    function iE() {
      return 0 === qE && CE.length > 0 && CE.every(SE)
    }

    function sE() {
      const EE = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return oE.push(EE), () => (oE = oE.filter((mE => mE !== EE)), EE)
    }

    function RE(EE) {
      return AE.push(EE), () => {
        AE = AE.filter((mE => mE !== EE))
      }
    }

    function BE(EE) {
      iE() && (PE.push(EE), PE.length > UE && PE.shift());
      for (const uE of oE) uE.draws++, uE.costMs += EE, uE.maxMs = Math.max(uE.maxMs, EE);
      if (0 === AE.length) return;
      const mE = AE;
      AE = [];
      for (const uE of mE) try {
        uE()
      } catch (XE) {
        console.warn("[bloxd-previews] an after-draw callback threw", XE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);