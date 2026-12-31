export const id = 71;
export const ids = [71];
export const modules = {
  8439: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MAX_LINES: () => HU,
      MAX_SETTLE_MS: () => dU,
      SETTLE_MS: () => XU,
      ScrollDebugLog: () => TU,
      changeText: () => VU,
      elementText: () => CU,
      fullStateText: () => KU,
      startScrollDebug: () => fU,
      touchedText: () => rU
    });
    var EU = aU(28),
      cU = aU(2387);
    const XU = 300,
      dU = 2e3,
      HU = 40,
      sU = 2,
      hU = {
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
      DU = Object.keys(hU),
      vU = new Set(["scrollHeight", "innerHeight"]);

    function AU(UU, pU) {
      const aU = 10 ** pU;
      return Math.round(UU * aU) / aU
    }

    function nU() {
      const UU = window.visualViewport;
      return {
        vvOffsetTop: AU(UU.offsetTop, 1),
        vvOffsetLeft: AU(UU.offsetLeft, 1),
        vvPageTop: AU(UU.pageTop, 1),
        vvPageLeft: AU(UU.pageLeft, 1),
        vvHeight: AU(UU.height, 1),
        vvScale: AU(UU.scale, 3),
        scrollX: AU(window.scrollX, 1),
        scrollY: AU(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function MU(UU, pU) {
      return `${hU[UU]} ${pU}`
    }

    function KU(UU) {
      return DU.map((pU => MU(pU, String(UU[pU])))).join(", ")
    }

    function VU(UU, pU, aU, EU) {
      return DU.flatMap((cU => {
        const XU = UU[cU] !== pU[cU],
          dU = aU[cU] < Math.min(UU[cU], pU[cU]) || EU[cU] > Math.max(UU[cU], pU[cU]);
        if (!XU && !dU && !vU.has(cU)) return [];
        return [MU(cU, `${XU?`${UU[cU]} -> ${pU[cU]}`:String(pU[cU])}${dU?` (via ${aU[cU]}..${EU[cU]})`:""}`)]
      })).join(", ")
    }

    function bU(UU, pU, aU) {
      return Object.fromEntries(DU.map((EU => [EU, aU(UU[EU], pU[EU])])))
    }

    function CU(UU) {
      var pU;
      const aU = (null !== (pU = UU.getAttribute("class")) && void 0 !== pU ? pU : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${UU.tagName.toLowerCase()}${aU?`.${aU}`:""}`
    }

    function rU(UU, pU) {
      const aU = [];
      for (let EU = UU.parentElement; null !== EU && aU.length < sU; EU = EU.parentElement) {
        const UU = pU(EU);
        "auto" !== UU && aU.push(`${UU} on ${CU(EU)}`)
      }
      return `${CU(UU)} touch-action ${pU(UU)}${aU.length>0?` (${aU.join(", ")})`:""}`
    }
    class TU {
      constructor(UU) {
        this.deps = UU, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const UU = this.deps.now(),
            pU = UU - this.lastEventMs;
          if (pU < XU && UU - this.burstStartMs < dU) return void(this.timer = setTimeout(this.settle, XU - pU));
          this.timer = null;
          const aU = this.deps.read(),
            {
              last: EU,
              innerScrolled: cU,
              burstTouch: sU
            } = this,
            hU = bU(this.low, aU, Math.min),
            vU = bU(this.high, aU, Math.max);
          if (this.last = aU, this.low = aU, this.high = aU, this.innerScrolled = null, nU = hU, MU = vU, DU.every((UU => nU[UU] === MU[UU])) || !this.burstInGame || !this.deps.inGame()) return;
          var nU, MU;
          if (this.lines === HU) return this.capped = !0, void this.deps.log(`further changes unlogged: ${HU} lines logged`);
          this.lines++;
          const KU = null === sU ? "no touch yet" : `touch on ${sU.text}, ${Math.round(this.burstStartMs-sU.atMs)} ms before`,
            rU = null === cU ? "" : `; inner scroll ${CU(cU)} scrollTop ${AU(cU.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(UU-this.burstStartMs)} ms; ${KU}${rU}: ${VU(EU,aU,hU,vU)}`)
        }, this.last = UU.read(), this.low = this.last, this.high = this.last, UU.log(`start: ${KU(this.last)}`)
      }
      moved() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const pU = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== UU && (null === pU || !UU.contains(pU.target))) return;
        const aU = this.deps.now();
        this.lastEventMs = aU, null === this.timer && (this.burstStartMs = aU, this.burstInGame = this.deps.inGame(), this.burstTouch = pU, this.timer = setTimeout(this.settle, XU));
        const EU = this.deps.read();
        this.low = bU(this.low, EU, Math.min), this.high = bU(this.high, EU, Math.max), this.innerScrolled = null !== UU && void 0 !== UU ? UU : this.innerScrolled
      }
    }

    function fU() {
      let UU = null;
      const pU = new TU({
        read: nU,
        inGame: () => "inGame" === EU.e.get("gameState"),
        lastTouch: () => UU,
        log: UU => {
          (0, cU.h)("scroll", UU)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (pU => {
        if (pU.target instanceof Element) {
          const aU = rU(pU.target, (UU => getComputedStyle(UU).touchAction));
          UU = {
            target: pU.target,
            text: aU,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (UU => {
        pU.moved(UU.target instanceof Element ? UU.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const aU = () => {
        pU.moved()
      };
      window.addEventListener("resize", aU, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", aU, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", aU, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);