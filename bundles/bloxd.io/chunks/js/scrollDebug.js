export const id = 69;
export const ids = [69];
export const modules = {
  7640: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      MAX_LINES: () => UE,
      MAX_SETTLE_MS: () => lE,
      SETTLE_MS: () => pE,
      ScrollDebugLog: () => TE,
      changeText: () => AE,
      elementText: () => oE,
      fullStateText: () => eE,
      startScrollDebug: () => yE,
      touchedText: () => JE
    });
    var uE = XE(25),
      OE = XE(1726);
    const pE = 300,
      lE = 2e3,
      UE = 40,
      DE = 2,
      qE = {
        vvOffsetTop: "vv offsetTop",
        vvOffsetLeft: "vv offsetLeft",
        vvPageTop: "vv pageTop",
        vvPageLeft: "vv pageLeft",
        vvHeight: "vv height",
        vvScale: "vv scale",
        scrollX: "scrollX",
        scrollY: "scrollY",
        scrollHeight: "scrollHeight",
        innerHeight: "innerHeight"
      },
      CE = Object.keys(qE),
      IE = new Set(["scrollHeight", "innerHeight"]);

    function cE(EE, mE) {
      const XE = 10 ** mE;
      return Math.round(EE * XE) / XE
    }

    function LE() {
      const EE = window.visualViewport;
      return {
        vvOffsetTop: cE(EE.offsetTop, 1),
        vvOffsetLeft: cE(EE.offsetLeft, 1),
        vvPageTop: cE(EE.pageTop, 1),
        vvPageLeft: cE(EE.pageLeft, 1),
        vvHeight: cE(EE.height, 1),
        vvScale: cE(EE.scale, 3),
        scrollX: cE(window.scrollX, 1),
        scrollY: cE(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function ME(EE, mE) {
      return `${qE[EE]} ${mE}`
    }

    function eE(EE) {
      return CE.map((mE => ME(mE, String(EE[mE])))).join(", ")
    }

    function AE(EE, mE, XE, uE) {
      return CE.flatMap((OE => {
        const pE = EE[OE] !== mE[OE],
          lE = XE[OE] < Math.min(EE[OE], mE[OE]) || uE[OE] > Math.max(EE[OE], mE[OE]);
        if (!pE && !lE && !IE.has(OE)) return [];
        return [ME(OE, `${pE?`${EE[OE]} -> ${mE[OE]}`:String(mE[OE])}${lE?` (via ${XE[OE]}..${uE[OE]})`:""}`)]
      })).join(", ")
    }

    function PE(EE, mE, XE) {
      return Object.fromEntries(CE.map((uE => [uE, XE(EE[uE], mE[uE])])))
    }

    function oE(EE) {
      var mE;
      const XE = (null !== (mE = EE.getAttribute("class")) && void 0 !== mE ? mE : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${EE.tagName.toLowerCase()}${XE?`.${XE}`:""}`
    }

    function JE(EE, mE) {
      const XE = [];
      for (let uE = EE.parentElement; null !== uE && XE.length < DE; uE = uE.parentElement) {
        const EE = mE(uE);
        "auto" !== EE && XE.push(`${EE} on ${oE(uE)}`)
      }
      return `${oE(EE)} touch-action ${mE(EE)}${XE.length>0?` (${XE.join(", ")})`:""}`
    }
    class TE {
      constructor(EE) {
        this.deps = EE, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const EE = this.deps.now(),
            mE = EE - this.lastEventMs;
          if (mE < pE && EE - this.burstStartMs < lE) return void(this.timer = setTimeout(this.settle, pE - mE));
          this.timer = null;
          const XE = this.deps.read(),
            {
              last: uE,
              innerScrolled: OE,
              burstTouch: DE
            } = this,
            qE = PE(this.low, XE, Math.min),
            IE = PE(this.high, XE, Math.max);
          if (this.last = XE, this.low = XE, this.high = XE, this.innerScrolled = null, LE = qE, ME = IE, CE.every((EE => LE[EE] === ME[EE])) || !this.burstInGame || !this.deps.inGame()) return;
          var LE, ME;
          if (this.lines === UE) return this.capped = !0, void this.deps.log(`further changes unlogged: ${UE} lines logged`);
          this.lines++;
          const eE = null === DE ? "no touch yet" : `touch on ${DE.text}, ${Math.round(this.burstStartMs-DE.atMs)} ms before`,
            JE = null === OE ? "" : `; inner scroll ${oE(OE)} scrollTop ${cE(OE.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(EE-this.burstStartMs)} ms; ${eE}${JE}: ${AE(uE,XE,qE,IE)}`)
        }, this.last = EE.read(), this.low = this.last, this.high = this.last, EE.log(`start: ${eE(this.last)}`)
      }
      moved() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const mE = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== EE && (null === mE || !EE.contains(mE.target))) return;
        const XE = this.deps.now();
        this.lastEventMs = XE, null === this.timer && (this.burstStartMs = XE, this.burstInGame = this.deps.inGame(), this.burstTouch = mE, this.timer = setTimeout(this.settle, pE));
        const uE = this.deps.read();
        this.low = PE(this.low, uE, Math.min), this.high = PE(this.high, uE, Math.max), this.innerScrolled = null !== EE && void 0 !== EE ? EE : this.innerScrolled
      }
    }

    function yE() {
      let EE = null;
      const mE = new TE({
        read: LE,
        inGame: () => "inGame" === uE.e.get("gameState"),
        lastTouch: () => EE,
        log: EE => {
          (0, OE.f)("scroll", EE)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (mE => {
        if (mE.target instanceof Element) {
          const XE = JE(mE.target, (EE => getComputedStyle(EE).touchAction));
          EE = {
            target: mE.target,
            text: XE,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (EE => {
        mE.moved(EE.target instanceof Element ? EE.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const XE = () => {
        mE.moved()
      };
      window.addEventListener("resize", XE, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", XE, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", XE, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);