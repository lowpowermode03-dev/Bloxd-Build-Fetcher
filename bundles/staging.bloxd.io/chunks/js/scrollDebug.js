export const id = 71;
export const ids = [71];
export const modules = {
  8285: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MAX_LINES: () => Bm,
      MAX_SETTLE_MS: () => Dm,
      SETTLE_MS: () => Am,
      ScrollDebugLog: () => pm,
      changeText: () => lm,
      elementText: () => Nm,
      fullStateText: () => Rm,
      startScrollDebug: () => Mm,
      touchedText: () => sm
    });
    var dm = Um(14),
      xm = Um(2342);
    const Am = 300,
      Dm = 2e3,
      Bm = 40,
      Pm = 2,
      Lm = {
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
      Fm = Object.keys(Lm),
      hm = new Set(["scrollHeight", "innerHeight"]);

    function bm(mm, Hm) {
      const Um = 10 ** Hm;
      return Math.round(mm * Um) / Um
    }

    function am() {
      const mm = window.visualViewport;
      return {
        vvOffsetTop: bm(mm.offsetTop, 1),
        vvOffsetLeft: bm(mm.offsetLeft, 1),
        vvPageTop: bm(mm.pageTop, 1),
        vvPageLeft: bm(mm.pageLeft, 1),
        vvHeight: bm(mm.height, 1),
        vvScale: bm(mm.scale, 3),
        scrollX: bm(window.scrollX, 1),
        scrollY: bm(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function km(mm, Hm) {
      return `${Lm[mm]} ${Hm}`
    }

    function Rm(mm) {
      return Fm.map((Hm => km(Hm, String(mm[Hm])))).join(", ")
    }

    function lm(mm, Hm, Um, dm) {
      return Fm.flatMap((xm => {
        const Am = mm[xm] !== Hm[xm],
          Dm = Um[xm] < Math.min(mm[xm], Hm[xm]) || dm[xm] > Math.max(mm[xm], Hm[xm]);
        if (!Am && !Dm && !hm.has(xm)) return [];
        return [km(xm, `${Am?`${mm[xm]} -> ${Hm[xm]}`:String(Hm[xm])}${Dm?` (via ${Um[xm]}..${dm[xm]})`:""}`)]
      })).join(", ")
    }

    function Im(mm, Hm, Um) {
      return Object.fromEntries(Fm.map((dm => [dm, Um(mm[dm], Hm[dm])])))
    }

    function Nm(mm) {
      var Hm;
      const Um = (null !== (Hm = mm.getAttribute("class")) && void 0 !== Hm ? Hm : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${mm.tagName.toLowerCase()}${Um?`.${Um}`:""}`
    }

    function sm(mm, Hm) {
      const Um = [];
      for (let dm = mm.parentElement; null !== dm && Um.length < Pm; dm = dm.parentElement) {
        const mm = Hm(dm);
        "auto" !== mm && Um.push(`${mm} on ${Nm(dm)}`)
      }
      return `${Nm(mm)} touch-action ${Hm(mm)}${Um.length>0?` (${Um.join(", ")})`:""}`
    }
    class pm {
      constructor(mm) {
        this.deps = mm, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const mm = this.deps.now(),
            Hm = mm - this.lastEventMs;
          if (Hm < Am && mm - this.burstStartMs < Dm) return void(this.timer = setTimeout(this.settle, Am - Hm));
          this.timer = null;
          const Um = this.deps.read(),
            {
              last: dm,
              innerScrolled: xm,
              burstTouch: Pm
            } = this,
            Lm = Im(this.low, Um, Math.min),
            hm = Im(this.high, Um, Math.max);
          if (this.last = Um, this.low = Um, this.high = Um, this.innerScrolled = null, am = Lm, km = hm, Fm.every((mm => am[mm] === km[mm])) || !this.burstInGame || !this.deps.inGame()) return;
          var am, km;
          if (this.lines === Bm) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Bm} lines logged`);
          this.lines++;
          const Rm = null === Pm ? "no touch yet" : `touch on ${Pm.text}, ${Math.round(this.burstStartMs-Pm.atMs)} ms before`,
            sm = null === xm ? "" : `; inner scroll ${Nm(xm)} scrollTop ${bm(xm.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(mm-this.burstStartMs)} ms; ${Rm}${sm}: ${lm(dm,Um,Lm,hm)}`)
        }, this.last = mm.read(), this.low = this.last, this.high = this.last, mm.log(`start: ${Rm(this.last)}`)
      }
      moved() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const Hm = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== mm && (null === Hm || !mm.contains(Hm.target))) return;
        const Um = this.deps.now();
        this.lastEventMs = Um, null === this.timer && (this.burstStartMs = Um, this.burstInGame = this.deps.inGame(), this.burstTouch = Hm, this.timer = setTimeout(this.settle, Am));
        const dm = this.deps.read();
        this.low = Im(this.low, dm, Math.min), this.high = Im(this.high, dm, Math.max), this.innerScrolled = null !== mm && void 0 !== mm ? mm : this.innerScrolled
      }
    }

    function Mm() {
      let mm = null;
      const Hm = new pm({
        read: am,
        inGame: () => "inGame" === dm.d.get("gameState"),
        lastTouch: () => mm,
        log: mm => {
          (0, xm.j)("scroll", mm)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (Hm => {
        if (Hm.target instanceof Element) {
          const Um = sm(Hm.target, (mm => getComputedStyle(mm).touchAction));
          mm = {
            target: Hm.target,
            text: Um,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (mm => {
        Hm.moved(mm.target instanceof Element ? mm.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Um = () => {
        Hm.moved()
      };
      window.addEventListener("resize", Um, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Um, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Um, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);