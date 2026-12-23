export const id = 69;
export const ids = [69];
export const modules = {
  7682: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      MAX_LINES: () => KV,
      MAX_SETTLE_MS: () => fV,
      SETTLE_MS: () => lV,
      ScrollDebugLog: () => oV,
      changeText: () => eV,
      elementText: () => YV,
      fullStateText: () => RV,
      startScrollDebug: () => OV,
      touchedText: () => wV
    });
    var kV = FV(21),
      iV = FV(1754);
    const lV = 300,
      fV = 2e3,
      KV = 40,
      yV = 2,
      IV = {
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
      dV = Object.keys(IV),
      XV = new Set(["scrollHeight", "innerHeight"]);

    function MV(VV, GV) {
      const FV = 10 ** GV;
      return Math.round(VV * FV) / FV
    }

    function LV() {
      const VV = window.visualViewport;
      return {
        vvOffsetTop: MV(VV.offsetTop, 1),
        vvOffsetLeft: MV(VV.offsetLeft, 1),
        vvPageTop: MV(VV.pageTop, 1),
        vvPageLeft: MV(VV.pageLeft, 1),
        vvHeight: MV(VV.height, 1),
        vvScale: MV(VV.scale, 3),
        scrollX: MV(window.scrollX, 1),
        scrollY: MV(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function jV(VV, GV) {
      return `${IV[VV]} ${GV}`
    }

    function RV(VV) {
      return dV.map((GV => jV(GV, String(VV[GV])))).join(", ")
    }

    function eV(VV, GV, FV, kV) {
      return dV.flatMap((iV => {
        const lV = VV[iV] !== GV[iV],
          fV = FV[iV] < Math.min(VV[iV], GV[iV]) || kV[iV] > Math.max(VV[iV], GV[iV]);
        if (!lV && !fV && !XV.has(iV)) return [];
        return [jV(iV, `${lV?`${VV[iV]} -> ${GV[iV]}`:String(GV[iV])}${fV?` (via ${FV[iV]}..${kV[iV]})`:""}`)]
      })).join(", ")
    }

    function gV(VV, GV, FV) {
      return Object.fromEntries(dV.map((kV => [kV, FV(VV[kV], GV[kV])])))
    }

    function YV(VV) {
      var GV;
      const FV = (null !== (GV = VV.getAttribute("class")) && void 0 !== GV ? GV : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${VV.tagName.toLowerCase()}${FV?`.${FV}`:""}`
    }

    function wV(VV, GV) {
      const FV = [];
      for (let kV = VV.parentElement; null !== kV && FV.length < yV; kV = kV.parentElement) {
        const VV = GV(kV);
        "auto" !== VV && FV.push(`${VV} on ${YV(kV)}`)
      }
      return `${YV(VV)} touch-action ${GV(VV)}${FV.length>0?` (${FV.join(", ")})`:""}`
    }
    class oV {
      constructor(VV) {
        this.deps = VV, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const VV = this.deps.now(),
            GV = VV - this.lastEventMs;
          if (GV < lV && VV - this.burstStartMs < fV) return void(this.timer = setTimeout(this.settle, lV - GV));
          this.timer = null;
          const FV = this.deps.read(),
            {
              last: kV,
              innerScrolled: iV,
              burstTouch: yV
            } = this,
            IV = gV(this.low, FV, Math.min),
            XV = gV(this.high, FV, Math.max);
          if (this.last = FV, this.low = FV, this.high = FV, this.innerScrolled = null, LV = IV, jV = XV, dV.every((VV => LV[VV] === jV[VV])) || !this.burstInGame || !this.deps.inGame()) return;
          var LV, jV;
          if (this.lines === KV) return this.capped = !0, void this.deps.log(`further changes unlogged: ${KV} lines logged`);
          this.lines++;
          const RV = null === yV ? "no touch yet" : `touch on ${yV.text}, ${Math.round(this.burstStartMs-yV.atMs)} ms before`,
            wV = null === iV ? "" : `; inner scroll ${YV(iV)} scrollTop ${MV(iV.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(VV-this.burstStartMs)} ms; ${RV}${wV}: ${eV(kV,FV,IV,XV)}`)
        }, this.last = VV.read(), this.low = this.last, this.high = this.last, VV.log(`start: ${RV(this.last)}`)
      }
      moved() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const GV = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== VV && (null === GV || !VV.contains(GV.target))) return;
        const FV = this.deps.now();
        this.lastEventMs = FV, null === this.timer && (this.burstStartMs = FV, this.burstInGame = this.deps.inGame(), this.burstTouch = GV, this.timer = setTimeout(this.settle, lV));
        const kV = this.deps.read();
        this.low = gV(this.low, kV, Math.min), this.high = gV(this.high, kV, Math.max), this.innerScrolled = null !== VV && void 0 !== VV ? VV : this.innerScrolled
      }
    }

    function OV() {
      let VV = null;
      const GV = new oV({
        read: LV,
        inGame: () => "inGame" === kV.e.get("gameState"),
        lastTouch: () => VV,
        log: VV => {
          (0, iV.l)("scroll", VV)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (GV => {
        if (GV.target instanceof Element) {
          const FV = wV(GV.target, (VV => getComputedStyle(VV).touchAction));
          VV = {
            target: GV.target,
            text: FV,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (VV => {
        GV.moved(VV.target instanceof Element ? VV.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const FV = () => {
        GV.moved()
      };
      window.addEventListener("resize", FV, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", FV, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", FV, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);