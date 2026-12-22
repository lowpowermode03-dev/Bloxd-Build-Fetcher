export const id = 69;
export const ids = [69];
export const modules = {
  7486: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      MAX_LINES: () => SI,
      MAX_SETTLE_MS: () => KI,
      SETTLE_MS: () => aI,
      ScrollDebugLog: () => zI,
      changeText: () => JI,
      elementText: () => hI,
      fullStateText: () => cI,
      startScrollDebug: () => dI,
      touchedText: () => pI
    });
    var AI = eI(26),
      XI = eI(1615);
    const aI = 300,
      KI = 2e3,
      SI = 40,
      fI = 2,
      GI = {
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
      uI = Object.keys(GI),
      yI = new Set(["scrollHeight", "innerHeight"]);

    function TI(II, LI) {
      const eI = 10 ** LI;
      return Math.round(II * eI) / eI
    }

    function HI() {
      const II = window.visualViewport;
      return {
        vvOffsetTop: TI(II.offsetTop, 1),
        vvOffsetLeft: TI(II.offsetLeft, 1),
        vvPageTop: TI(II.pageTop, 1),
        vvPageLeft: TI(II.pageLeft, 1),
        vvHeight: TI(II.height, 1),
        vvScale: TI(II.scale, 3),
        scrollX: TI(window.scrollX, 1),
        scrollY: TI(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function vI(II, LI) {
      return `${GI[II]} ${LI}`
    }

    function cI(II) {
      return uI.map((LI => vI(LI, String(II[LI])))).join(", ")
    }

    function JI(II, LI, eI, AI) {
      return uI.flatMap((XI => {
        const aI = II[XI] !== LI[XI],
          KI = eI[XI] < Math.min(II[XI], LI[XI]) || AI[XI] > Math.max(II[XI], LI[XI]);
        if (!aI && !KI && !yI.has(XI)) return [];
        return [vI(XI, `${aI?`${II[XI]} -> ${LI[XI]}`:String(LI[XI])}${KI?` (via ${eI[XI]}..${AI[XI]})`:""}`)]
      })).join(", ")
    }

    function BI(II, LI, eI) {
      return Object.fromEntries(uI.map((AI => [AI, eI(II[AI], LI[AI])])))
    }

    function hI(II) {
      var LI;
      const eI = (null !== (LI = II.getAttribute("class")) && void 0 !== LI ? LI : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${II.tagName.toLowerCase()}${eI?`.${eI}`:""}`
    }

    function pI(II, LI) {
      const eI = [];
      for (let AI = II.parentElement; null !== AI && eI.length < fI; AI = AI.parentElement) {
        const II = LI(AI);
        "auto" !== II && eI.push(`${II} on ${hI(AI)}`)
      }
      return `${hI(II)} touch-action ${LI(II)}${eI.length>0?` (${eI.join(", ")})`:""}`
    }
    class zI {
      constructor(II) {
        this.deps = II, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const II = this.deps.now(),
            LI = II - this.lastEventMs;
          if (LI < aI && II - this.burstStartMs < KI) return void(this.timer = setTimeout(this.settle, aI - LI));
          this.timer = null;
          const eI = this.deps.read(),
            {
              last: AI,
              innerScrolled: XI,
              burstTouch: fI
            } = this,
            GI = BI(this.low, eI, Math.min),
            yI = BI(this.high, eI, Math.max);
          if (this.last = eI, this.low = eI, this.high = eI, this.innerScrolled = null, HI = GI, vI = yI, uI.every((II => HI[II] === vI[II])) || !this.burstInGame || !this.deps.inGame()) return;
          var HI, vI;
          if (this.lines === SI) return this.capped = !0, void this.deps.log(`further changes unlogged: ${SI} lines logged`);
          this.lines++;
          const cI = null === fI ? "no touch yet" : `touch on ${fI.text}, ${Math.round(this.burstStartMs-fI.atMs)} ms before`,
            pI = null === XI ? "" : `; inner scroll ${hI(XI)} scrollTop ${TI(XI.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(II-this.burstStartMs)} ms; ${cI}${pI}: ${JI(AI,eI,GI,yI)}`)
        }, this.last = II.read(), this.low = this.last, this.high = this.last, II.log(`start: ${cI(this.last)}`)
      }
      moved() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const LI = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== II && (null === LI || !II.contains(LI.target))) return;
        const eI = this.deps.now();
        this.lastEventMs = eI, null === this.timer && (this.burstStartMs = eI, this.burstInGame = this.deps.inGame(), this.burstTouch = LI, this.timer = setTimeout(this.settle, aI));
        const AI = this.deps.read();
        this.low = BI(this.low, AI, Math.min), this.high = BI(this.high, AI, Math.max), this.innerScrolled = null !== II && void 0 !== II ? II : this.innerScrolled
      }
    }

    function dI() {
      let II = null;
      const LI = new zI({
        read: HI,
        inGame: () => "inGame" === AI.e.get("gameState"),
        lastTouch: () => II,
        log: II => {
          (0, XI.l)("scroll", II)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (LI => {
        if (LI.target instanceof Element) {
          const eI = pI(LI.target, (II => getComputedStyle(II).touchAction));
          II = {
            target: LI.target,
            text: eI,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (II => {
        LI.moved(II.target instanceof Element ? II.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const eI = () => {
        LI.moved()
      };
      window.addEventListener("resize", eI, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", eI, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", eI, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);