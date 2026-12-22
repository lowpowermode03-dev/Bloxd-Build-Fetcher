export const id = 69;
export const ids = [69];
export const modules = {
  7587: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      MAX_LINES: () => pF,
      MAX_SETTLE_MS: () => ZF,
      SETTLE_MS: () => UF,
      ScrollDebugLog: () => MF,
      changeText: () => eF,
      elementText: () => vF,
      fullStateText: () => GF,
      startScrollDebug: () => wF,
      touchedText: () => QF
    });
    var EF = yF(15),
      VF = yF(1669);
    const UF = 300,
      ZF = 2e3,
      pF = 40,
      uF = 2,
      HF = {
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
      NF = Object.keys(HF),
      rF = new Set(["scrollHeight", "innerHeight"]);

    function AF(FF, LF) {
      const yF = 10 ** LF;
      return Math.round(FF * yF) / yF
    }

    function CF() {
      const FF = window.visualViewport;
      return {
        vvOffsetTop: AF(FF.offsetTop, 1),
        vvOffsetLeft: AF(FF.offsetLeft, 1),
        vvPageTop: AF(FF.pageTop, 1),
        vvPageLeft: AF(FF.pageLeft, 1),
        vvHeight: AF(FF.height, 1),
        vvScale: AF(FF.scale, 3),
        scrollX: AF(window.scrollX, 1),
        scrollY: AF(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function JF(FF, LF) {
      return `${HF[FF]} ${LF}`
    }

    function GF(FF) {
      return NF.map((LF => JF(LF, String(FF[LF])))).join(", ")
    }

    function eF(FF, LF, yF, EF) {
      return NF.flatMap((VF => {
        const UF = FF[VF] !== LF[VF],
          ZF = yF[VF] < Math.min(FF[VF], LF[VF]) || EF[VF] > Math.max(FF[VF], LF[VF]);
        if (!UF && !ZF && !rF.has(VF)) return [];
        return [JF(VF, `${UF?`${FF[VF]} -> ${LF[VF]}`:String(LF[VF])}${ZF?` (via ${yF[VF]}..${EF[VF]})`:""}`)]
      })).join(", ")
    }

    function bF(FF, LF, yF) {
      return Object.fromEntries(NF.map((EF => [EF, yF(FF[EF], LF[EF])])))
    }

    function vF(FF) {
      var LF;
      const yF = (null !== (LF = FF.getAttribute("class")) && void 0 !== LF ? LF : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${FF.tagName.toLowerCase()}${yF?`.${yF}`:""}`
    }

    function QF(FF, LF) {
      const yF = [];
      for (let EF = FF.parentElement; null !== EF && yF.length < uF; EF = EF.parentElement) {
        const FF = LF(EF);
        "auto" !== FF && yF.push(`${FF} on ${vF(EF)}`)
      }
      return `${vF(FF)} touch-action ${LF(FF)}${yF.length>0?` (${yF.join(", ")})`:""}`
    }
    class MF {
      constructor(FF) {
        this.deps = FF, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const FF = this.deps.now(),
            LF = FF - this.lastEventMs;
          if (LF < UF && FF - this.burstStartMs < ZF) return void(this.timer = setTimeout(this.settle, UF - LF));
          this.timer = null;
          const yF = this.deps.read(),
            {
              last: EF,
              innerScrolled: VF,
              burstTouch: uF
            } = this,
            HF = bF(this.low, yF, Math.min),
            rF = bF(this.high, yF, Math.max);
          if (this.last = yF, this.low = yF, this.high = yF, this.innerScrolled = null, CF = HF, JF = rF, NF.every((FF => CF[FF] === JF[FF])) || !this.burstInGame || !this.deps.inGame()) return;
          var CF, JF;
          if (this.lines === pF) return this.capped = !0, void this.deps.log(`further changes unlogged: ${pF} lines logged`);
          this.lines++;
          const GF = null === uF ? "no touch yet" : `touch on ${uF.text}, ${Math.round(this.burstStartMs-uF.atMs)} ms before`,
            QF = null === VF ? "" : `; inner scroll ${vF(VF)} scrollTop ${AF(VF.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(FF-this.burstStartMs)} ms; ${GF}${QF}: ${eF(EF,yF,HF,rF)}`)
        }, this.last = FF.read(), this.low = this.last, this.high = this.last, FF.log(`start: ${GF(this.last)}`)
      }
      moved() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const LF = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== FF && (null === LF || !FF.contains(LF.target))) return;
        const yF = this.deps.now();
        this.lastEventMs = yF, null === this.timer && (this.burstStartMs = yF, this.burstInGame = this.deps.inGame(), this.burstTouch = LF, this.timer = setTimeout(this.settle, UF));
        const EF = this.deps.read();
        this.low = bF(this.low, EF, Math.min), this.high = bF(this.high, EF, Math.max), this.innerScrolled = null !== FF && void 0 !== FF ? FF : this.innerScrolled
      }
    }

    function wF() {
      let FF = null;
      const LF = new MF({
        read: CF,
        inGame: () => "inGame" === EF.b.get("gameState"),
        lastTouch: () => FF,
        log: FF => {
          (0, VF.i)("scroll", FF)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (LF => {
        if (LF.target instanceof Element) {
          const yF = QF(LF.target, (FF => getComputedStyle(FF).touchAction));
          FF = {
            target: LF.target,
            text: yF,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (FF => {
        LF.moved(FF.target instanceof Element ? FF.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const yF = () => {
        LF.moved()
      };
      window.addEventListener("resize", yF, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", yF, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", yF, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);