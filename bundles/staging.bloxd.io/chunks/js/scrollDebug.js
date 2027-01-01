export const id = 71;
export const ids = [71];
export const modules = {
  8472: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MAX_LINES: () => yC,
      MAX_SETTLE_MS: () => gC,
      SETTLE_MS: () => cC,
      ScrollDebugLog: () => SC,
      changeText: () => tC,
      elementText: () => fC,
      fullStateText: () => iC,
      startScrollDebug: () => PC,
      touchedText: () => UC
    });
    var IC = zC(29),
      wC = zC(2370);
    const cC = 300,
      gC = 2e3,
      yC = 40,
      kC = 2,
      GC = {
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
      vC = Object.keys(GC),
      pC = new Set(["scrollHeight", "innerHeight"]);

    function nC(CC, FC) {
      const zC = 10 ** FC;
      return Math.round(CC * zC) / zC
    }

    function MC() {
      const CC = window.visualViewport;
      return {
        vvOffsetTop: nC(CC.offsetTop, 1),
        vvOffsetLeft: nC(CC.offsetLeft, 1),
        vvPageTop: nC(CC.pageTop, 1),
        vvPageLeft: nC(CC.pageLeft, 1),
        vvHeight: nC(CC.height, 1),
        vvScale: nC(CC.scale, 3),
        scrollX: nC(window.scrollX, 1),
        scrollY: nC(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function NC(CC, FC) {
      return `${GC[CC]} ${FC}`
    }

    function iC(CC) {
      return vC.map((FC => NC(FC, String(CC[FC])))).join(", ")
    }

    function tC(CC, FC, zC, IC) {
      return vC.flatMap((wC => {
        const cC = CC[wC] !== FC[wC],
          gC = zC[wC] < Math.min(CC[wC], FC[wC]) || IC[wC] > Math.max(CC[wC], FC[wC]);
        if (!cC && !gC && !pC.has(wC)) return [];
        return [NC(wC, `${cC?`${CC[wC]} -> ${FC[wC]}`:String(FC[wC])}${gC?` (via ${zC[wC]}..${IC[wC]})`:""}`)]
      })).join(", ")
    }

    function JC(CC, FC, zC) {
      return Object.fromEntries(vC.map((IC => [IC, zC(CC[IC], FC[IC])])))
    }

    function fC(CC) {
      var FC;
      const zC = (null !== (FC = CC.getAttribute("class")) && void 0 !== FC ? FC : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${CC.tagName.toLowerCase()}${zC?`.${zC}`:""}`
    }

    function UC(CC, FC) {
      const zC = [];
      for (let IC = CC.parentElement; null !== IC && zC.length < kC; IC = IC.parentElement) {
        const CC = FC(IC);
        "auto" !== CC && zC.push(`${CC} on ${fC(IC)}`)
      }
      return `${fC(CC)} touch-action ${FC(CC)}${zC.length>0?` (${zC.join(", ")})`:""}`
    }
    class SC {
      constructor(CC) {
        this.deps = CC, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const CC = this.deps.now(),
            FC = CC - this.lastEventMs;
          if (FC < cC && CC - this.burstStartMs < gC) return void(this.timer = setTimeout(this.settle, cC - FC));
          this.timer = null;
          const zC = this.deps.read(),
            {
              last: IC,
              innerScrolled: wC,
              burstTouch: kC
            } = this,
            GC = JC(this.low, zC, Math.min),
            pC = JC(this.high, zC, Math.max);
          if (this.last = zC, this.low = zC, this.high = zC, this.innerScrolled = null, MC = GC, NC = pC, vC.every((CC => MC[CC] === NC[CC])) || !this.burstInGame || !this.deps.inGame()) return;
          var MC, NC;
          if (this.lines === yC) return this.capped = !0, void this.deps.log(`further changes unlogged: ${yC} lines logged`);
          this.lines++;
          const iC = null === kC ? "no touch yet" : `touch on ${kC.text}, ${Math.round(this.burstStartMs-kC.atMs)} ms before`,
            UC = null === wC ? "" : `; inner scroll ${fC(wC)} scrollTop ${nC(wC.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(CC-this.burstStartMs)} ms; ${iC}${UC}: ${tC(IC,zC,GC,pC)}`)
        }, this.last = CC.read(), this.low = this.last, this.high = this.last, CC.log(`start: ${iC(this.last)}`)
      }
      moved() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const FC = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== CC && (null === FC || !CC.contains(FC.target))) return;
        const zC = this.deps.now();
        this.lastEventMs = zC, null === this.timer && (this.burstStartMs = zC, this.burstInGame = this.deps.inGame(), this.burstTouch = FC, this.timer = setTimeout(this.settle, cC));
        const IC = this.deps.read();
        this.low = JC(this.low, IC, Math.min), this.high = JC(this.high, IC, Math.max), this.innerScrolled = null !== CC && void 0 !== CC ? CC : this.innerScrolled
      }
    }

    function PC() {
      let CC = null;
      const FC = new SC({
        read: MC,
        inGame: () => "inGame" === IC.b.get("gameState"),
        lastTouch: () => CC,
        log: CC => {
          (0, wC.l)("scroll", CC)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (FC => {
        if (FC.target instanceof Element) {
          const zC = UC(FC.target, (CC => getComputedStyle(CC).touchAction));
          CC = {
            target: FC.target,
            text: zC,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (CC => {
        FC.moved(CC.target instanceof Element ? CC.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const zC = () => {
        FC.moved()
      };
      window.addEventListener("resize", zC, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", zC, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", zC, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);