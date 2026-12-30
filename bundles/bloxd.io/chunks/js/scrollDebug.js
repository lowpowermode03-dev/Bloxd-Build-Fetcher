export const id = 71;
export const ids = [71];
export const modules = {
  8281: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MAX_LINES: () => gm,
      MAX_SETTLE_MS: () => nm,
      SETTLE_MS: () => Om,
      ScrollDebugLog: () => Jm,
      changeText: () => Dm,
      elementText: () => Pm,
      fullStateText: () => Vm,
      startScrollDebug: () => Am,
      touchedText: () => tm
    });
    var am = Qm(16),
      Xm = Qm(2338);
    const Om = 300,
      nm = 2e3,
      gm = 40,
      Ym = 2,
      cm = {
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
      Km = Object.keys(cm),
      ym = new Set(["scrollHeight", "innerHeight"]);

    function em(mm, xm) {
      const Qm = 10 ** xm;
      return Math.round(mm * Qm) / Qm
    }

    function Fm() {
      const mm = window.visualViewport;
      return {
        vvOffsetTop: em(mm.offsetTop, 1),
        vvOffsetLeft: em(mm.offsetLeft, 1),
        vvPageTop: em(mm.pageTop, 1),
        vvPageLeft: em(mm.pageLeft, 1),
        vvHeight: em(mm.height, 1),
        vvScale: em(mm.scale, 3),
        scrollX: em(window.scrollX, 1),
        scrollY: em(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function bm(mm, xm) {
      return `${cm[mm]} ${xm}`
    }

    function Vm(mm) {
      return Km.map((xm => bm(xm, String(mm[xm])))).join(", ")
    }

    function Dm(mm, xm, Qm, am) {
      return Km.flatMap((Xm => {
        const Om = mm[Xm] !== xm[Xm],
          nm = Qm[Xm] < Math.min(mm[Xm], xm[Xm]) || am[Xm] > Math.max(mm[Xm], xm[Xm]);
        if (!Om && !nm && !ym.has(Xm)) return [];
        return [bm(Xm, `${Om?`${mm[Xm]} -> ${xm[Xm]}`:String(xm[Xm])}${nm?` (via ${Qm[Xm]}..${am[Xm]})`:""}`)]
      })).join(", ")
    }

    function um(mm, xm, Qm) {
      return Object.fromEntries(Km.map((am => [am, Qm(mm[am], xm[am])])))
    }

    function Pm(mm) {
      var xm;
      const Qm = (null !== (xm = mm.getAttribute("class")) && void 0 !== xm ? xm : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${mm.tagName.toLowerCase()}${Qm?`.${Qm}`:""}`
    }

    function tm(mm, xm) {
      const Qm = [];
      for (let am = mm.parentElement; null !== am && Qm.length < Ym; am = am.parentElement) {
        const mm = xm(am);
        "auto" !== mm && Qm.push(`${mm} on ${Pm(am)}`)
      }
      return `${Pm(mm)} touch-action ${xm(mm)}${Qm.length>0?` (${Qm.join(", ")})`:""}`
    }
    class Jm {
      constructor(mm) {
        this.deps = mm, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const mm = this.deps.now(),
            xm = mm - this.lastEventMs;
          if (xm < Om && mm - this.burstStartMs < nm) return void(this.timer = setTimeout(this.settle, Om - xm));
          this.timer = null;
          const Qm = this.deps.read(),
            {
              last: am,
              innerScrolled: Xm,
              burstTouch: Ym
            } = this,
            cm = um(this.low, Qm, Math.min),
            ym = um(this.high, Qm, Math.max);
          if (this.last = Qm, this.low = Qm, this.high = Qm, this.innerScrolled = null, Fm = cm, bm = ym, Km.every((mm => Fm[mm] === bm[mm])) || !this.burstInGame || !this.deps.inGame()) return;
          var Fm, bm;
          if (this.lines === gm) return this.capped = !0, void this.deps.log(`further changes unlogged: ${gm} lines logged`);
          this.lines++;
          const Vm = null === Ym ? "no touch yet" : `touch on ${Ym.text}, ${Math.round(this.burstStartMs-Ym.atMs)} ms before`,
            tm = null === Xm ? "" : `; inner scroll ${Pm(Xm)} scrollTop ${em(Xm.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(mm-this.burstStartMs)} ms; ${Vm}${tm}: ${Dm(am,Qm,cm,ym)}`)
        }, this.last = mm.read(), this.low = this.last, this.high = this.last, mm.log(`start: ${Vm(this.last)}`)
      }
      moved() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const xm = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== mm && (null === xm || !mm.contains(xm.target))) return;
        const Qm = this.deps.now();
        this.lastEventMs = Qm, null === this.timer && (this.burstStartMs = Qm, this.burstInGame = this.deps.inGame(), this.burstTouch = xm, this.timer = setTimeout(this.settle, Om));
        const am = this.deps.read();
        this.low = um(this.low, am, Math.min), this.high = um(this.high, am, Math.max), this.innerScrolled = null !== mm && void 0 !== mm ? mm : this.innerScrolled
      }
    }

    function Am() {
      let mm = null;
      const xm = new Jm({
        read: Fm,
        inGame: () => "inGame" === am.e.get("gameState"),
        lastTouch: () => mm,
        log: mm => {
          (0, Xm.j)("scroll", mm)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (xm => {
        if (xm.target instanceof Element) {
          const Qm = tm(xm.target, (mm => getComputedStyle(mm).touchAction));
          mm = {
            target: xm.target,
            text: Qm,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (mm => {
        xm.moved(mm.target instanceof Element ? mm.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Qm = () => {
        xm.moved()
      };
      window.addEventListener("resize", Qm, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Qm, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Qm, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);