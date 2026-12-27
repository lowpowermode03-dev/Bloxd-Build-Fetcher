export const id = 70;
export const ids = [70];
export const modules = {
  8108: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      MAX_LINES: () => yZ,
      MAX_SETTLE_MS: () => pZ,
      SETTLE_MS: () => GZ,
      ScrollDebugLog: () => nZ,
      changeText: () => qZ,
      elementText: () => hZ,
      fullStateText: () => uZ,
      startScrollDebug: () => JZ,
      touchedText: () => oZ
    });
    var aZ = QZ(20),
      sZ = QZ(2275);
    const GZ = 300,
      pZ = 2e3,
      yZ = 40,
      rZ = 2,
      NZ = {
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
      gZ = Object.keys(NZ),
      IZ = new Set(["scrollHeight", "innerHeight"]);

    function CZ(ZZ, fZ) {
      const QZ = 10 ** fZ;
      return Math.round(ZZ * QZ) / QZ
    }

    function KZ() {
      const ZZ = window.visualViewport;
      return {
        vvOffsetTop: CZ(ZZ.offsetTop, 1),
        vvOffsetLeft: CZ(ZZ.offsetLeft, 1),
        vvPageTop: CZ(ZZ.pageTop, 1),
        vvPageLeft: CZ(ZZ.pageLeft, 1),
        vvHeight: CZ(ZZ.height, 1),
        vvScale: CZ(ZZ.scale, 3),
        scrollX: CZ(window.scrollX, 1),
        scrollY: CZ(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function vZ(ZZ, fZ) {
      return `${NZ[ZZ]} ${fZ}`
    }

    function uZ(ZZ) {
      return gZ.map((fZ => vZ(fZ, String(ZZ[fZ])))).join(", ")
    }

    function qZ(ZZ, fZ, QZ, aZ) {
      return gZ.flatMap((sZ => {
        const GZ = ZZ[sZ] !== fZ[sZ],
          pZ = QZ[sZ] < Math.min(ZZ[sZ], fZ[sZ]) || aZ[sZ] > Math.max(ZZ[sZ], fZ[sZ]);
        if (!GZ && !pZ && !IZ.has(sZ)) return [];
        return [vZ(sZ, `${GZ?`${ZZ[sZ]} -> ${fZ[sZ]}`:String(fZ[sZ])}${pZ?` (via ${QZ[sZ]}..${aZ[sZ]})`:""}`)]
      })).join(", ")
    }

    function zZ(ZZ, fZ, QZ) {
      return Object.fromEntries(gZ.map((aZ => [aZ, QZ(ZZ[aZ], fZ[aZ])])))
    }

    function hZ(ZZ) {
      var fZ;
      const QZ = (null !== (fZ = ZZ.getAttribute("class")) && void 0 !== fZ ? fZ : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ZZ.tagName.toLowerCase()}${QZ?`.${QZ}`:""}`
    }

    function oZ(ZZ, fZ) {
      const QZ = [];
      for (let aZ = ZZ.parentElement; null !== aZ && QZ.length < rZ; aZ = aZ.parentElement) {
        const ZZ = fZ(aZ);
        "auto" !== ZZ && QZ.push(`${ZZ} on ${hZ(aZ)}`)
      }
      return `${hZ(ZZ)} touch-action ${fZ(ZZ)}${QZ.length>0?` (${QZ.join(", ")})`:""}`
    }
    class nZ {
      constructor(ZZ) {
        this.deps = ZZ, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ZZ = this.deps.now(),
            fZ = ZZ - this.lastEventMs;
          if (fZ < GZ && ZZ - this.burstStartMs < pZ) return void(this.timer = setTimeout(this.settle, GZ - fZ));
          this.timer = null;
          const QZ = this.deps.read(),
            {
              last: aZ,
              innerScrolled: sZ,
              burstTouch: rZ
            } = this,
            NZ = zZ(this.low, QZ, Math.min),
            IZ = zZ(this.high, QZ, Math.max);
          if (this.last = QZ, this.low = QZ, this.high = QZ, this.innerScrolled = null, KZ = NZ, vZ = IZ, gZ.every((ZZ => KZ[ZZ] === vZ[ZZ])) || !this.burstInGame || !this.deps.inGame()) return;
          var KZ, vZ;
          if (this.lines === yZ) return this.capped = !0, void this.deps.log(`further changes unlogged: ${yZ} lines logged`);
          this.lines++;
          const uZ = null === rZ ? "no touch yet" : `touch on ${rZ.text}, ${Math.round(this.burstStartMs-rZ.atMs)} ms before`,
            oZ = null === sZ ? "" : `; inner scroll ${hZ(sZ)} scrollTop ${CZ(sZ.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ZZ-this.burstStartMs)} ms; ${uZ}${oZ}: ${qZ(aZ,QZ,NZ,IZ)}`)
        }, this.last = ZZ.read(), this.low = this.last, this.high = this.last, ZZ.log(`start: ${uZ(this.last)}`)
      }
      moved() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const fZ = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ZZ && (null === fZ || !ZZ.contains(fZ.target))) return;
        const QZ = this.deps.now();
        this.lastEventMs = QZ, null === this.timer && (this.burstStartMs = QZ, this.burstInGame = this.deps.inGame(), this.burstTouch = fZ, this.timer = setTimeout(this.settle, GZ));
        const aZ = this.deps.read();
        this.low = zZ(this.low, aZ, Math.min), this.high = zZ(this.high, aZ, Math.max), this.innerScrolled = null !== ZZ && void 0 !== ZZ ? ZZ : this.innerScrolled
      }
    }

    function JZ() {
      let ZZ = null;
      const fZ = new nZ({
        read: KZ,
        inGame: () => "inGame" === aZ.e.get("gameState"),
        lastTouch: () => ZZ,
        log: ZZ => {
          (0, sZ.i)("scroll", ZZ)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (fZ => {
        if (fZ.target instanceof Element) {
          const QZ = oZ(fZ.target, (ZZ => getComputedStyle(ZZ).touchAction));
          ZZ = {
            target: fZ.target,
            text: QZ,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ZZ => {
        fZ.moved(ZZ.target instanceof Element ? ZZ.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const QZ = () => {
        fZ.moved()
      };
      window.addEventListener("resize", QZ, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", QZ, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", QZ, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);