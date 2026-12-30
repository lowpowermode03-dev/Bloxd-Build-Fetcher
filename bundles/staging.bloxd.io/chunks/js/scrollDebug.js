export const id = 71;
export const ids = [71];
export const modules = {
  8350: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MAX_LINES: () => VK,
      MAX_SETTLE_MS: () => XK,
      SETTLE_MS: () => AK,
      ScrollDebugLog: () => YK,
      changeText: () => RK,
      elementText: () => PK,
      fullStateText: () => tK,
      startScrollDebug: () => qK,
      touchedText: () => uK
    });
    var pK = iK(26),
      aK = iK(2373);
    const AK = 300,
      XK = 2e3,
      VK = 40,
      rK = 2,
      QK = {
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
      WK = Object.keys(QK),
      UK = new Set(["scrollHeight", "innerHeight"]);

    function vK(KK, wK) {
      const iK = 10 ** wK;
      return Math.round(KK * iK) / iK
    }

    function sK() {
      const KK = window.visualViewport;
      return {
        vvOffsetTop: vK(KK.offsetTop, 1),
        vvOffsetLeft: vK(KK.offsetLeft, 1),
        vvPageTop: vK(KK.pageTop, 1),
        vvPageLeft: vK(KK.pageLeft, 1),
        vvHeight: vK(KK.height, 1),
        vvScale: vK(KK.scale, 3),
        scrollX: vK(window.scrollX, 1),
        scrollY: vK(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function jK(KK, wK) {
      return `${QK[KK]} ${wK}`
    }

    function tK(KK) {
      return WK.map((wK => jK(wK, String(KK[wK])))).join(", ")
    }

    function RK(KK, wK, iK, pK) {
      return WK.flatMap((aK => {
        const AK = KK[aK] !== wK[aK],
          XK = iK[aK] < Math.min(KK[aK], wK[aK]) || pK[aK] > Math.max(KK[aK], wK[aK]);
        if (!AK && !XK && !UK.has(aK)) return [];
        return [jK(aK, `${AK?`${KK[aK]} -> ${wK[aK]}`:String(wK[aK])}${XK?` (via ${iK[aK]}..${pK[aK]})`:""}`)]
      })).join(", ")
    }

    function cK(KK, wK, iK) {
      return Object.fromEntries(WK.map((pK => [pK, iK(KK[pK], wK[pK])])))
    }

    function PK(KK) {
      var wK;
      const iK = (null !== (wK = KK.getAttribute("class")) && void 0 !== wK ? wK : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${KK.tagName.toLowerCase()}${iK?`.${iK}`:""}`
    }

    function uK(KK, wK) {
      const iK = [];
      for (let pK = KK.parentElement; null !== pK && iK.length < rK; pK = pK.parentElement) {
        const KK = wK(pK);
        "auto" !== KK && iK.push(`${KK} on ${PK(pK)}`)
      }
      return `${PK(KK)} touch-action ${wK(KK)}${iK.length>0?` (${iK.join(", ")})`:""}`
    }
    class YK {
      constructor(KK) {
        this.deps = KK, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const KK = this.deps.now(),
            wK = KK - this.lastEventMs;
          if (wK < AK && KK - this.burstStartMs < XK) return void(this.timer = setTimeout(this.settle, AK - wK));
          this.timer = null;
          const iK = this.deps.read(),
            {
              last: pK,
              innerScrolled: aK,
              burstTouch: rK
            } = this,
            QK = cK(this.low, iK, Math.min),
            UK = cK(this.high, iK, Math.max);
          if (this.last = iK, this.low = iK, this.high = iK, this.innerScrolled = null, sK = QK, jK = UK, WK.every((KK => sK[KK] === jK[KK])) || !this.burstInGame || !this.deps.inGame()) return;
          var sK, jK;
          if (this.lines === VK) return this.capped = !0, void this.deps.log(`further changes unlogged: ${VK} lines logged`);
          this.lines++;
          const tK = null === rK ? "no touch yet" : `touch on ${rK.text}, ${Math.round(this.burstStartMs-rK.atMs)} ms before`,
            uK = null === aK ? "" : `; inner scroll ${PK(aK)} scrollTop ${vK(aK.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(KK-this.burstStartMs)} ms; ${tK}${uK}: ${RK(pK,iK,QK,UK)}`)
        }, this.last = KK.read(), this.low = this.last, this.high = this.last, KK.log(`start: ${tK(this.last)}`)
      }
      moved() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const wK = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== KK && (null === wK || !KK.contains(wK.target))) return;
        const iK = this.deps.now();
        this.lastEventMs = iK, null === this.timer && (this.burstStartMs = iK, this.burstInGame = this.deps.inGame(), this.burstTouch = wK, this.timer = setTimeout(this.settle, AK));
        const pK = this.deps.read();
        this.low = cK(this.low, pK, Math.min), this.high = cK(this.high, pK, Math.max), this.innerScrolled = null !== KK && void 0 !== KK ? KK : this.innerScrolled
      }
    }

    function qK() {
      let KK = null;
      const wK = new YK({
        read: sK,
        inGame: () => "inGame" === pK.e.get("gameState"),
        lastTouch: () => KK,
        log: KK => {
          (0, aK.l)("scroll", KK)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (wK => {
        if (wK.target instanceof Element) {
          const iK = uK(wK.target, (KK => getComputedStyle(KK).touchAction));
          KK = {
            target: wK.target,
            text: iK,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (KK => {
        wK.moved(KK.target instanceof Element ? KK.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const iK = () => {
        wK.moved()
      };
      window.addEventListener("resize", iK, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", iK, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", iK, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);