export const id = 70;
export const ids = [70];
export const modules = {
  7867: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      MAX_LINES: () => li,
      MAX_SETTLE_MS: () => mi,
      SETTLE_MS: () => Wi,
      ScrollDebugLog: () => si,
      changeText: () => Qi,
      elementText: () => Yi,
      fullStateText: () => Xi,
      startScrollDebug: () => Oi,
      touchedText: () => di
    });
    var ei = Ui(22),
      Ri = Ui(1653);
    const Wi = 300,
      mi = 2e3,
      li = 40,
      Gi = 2,
      Ii = {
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
      vi = Object.keys(Ii),
      Si = new Set(["scrollHeight", "innerHeight"]);

    function Pi(ii, ui) {
      const Ui = 10 ** ui;
      return Math.round(ii * Ui) / Ui
    }

    function Di() {
      const ii = window.visualViewport;
      return {
        vvOffsetTop: Pi(ii.offsetTop, 1),
        vvOffsetLeft: Pi(ii.offsetLeft, 1),
        vvPageTop: Pi(ii.pageTop, 1),
        vvPageLeft: Pi(ii.pageLeft, 1),
        vvHeight: Pi(ii.height, 1),
        vvScale: Pi(ii.scale, 3),
        scrollX: Pi(window.scrollX, 1),
        scrollY: Pi(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Zi(ii, ui) {
      return `${Ii[ii]} ${ui}`
    }

    function Xi(ii) {
      return vi.map((ui => Zi(ui, String(ii[ui])))).join(", ")
    }

    function Qi(ii, ui, Ui, ei) {
      return vi.flatMap((Ri => {
        const Wi = ii[Ri] !== ui[Ri],
          mi = Ui[Ri] < Math.min(ii[Ri], ui[Ri]) || ei[Ri] > Math.max(ii[Ri], ui[Ri]);
        if (!Wi && !mi && !Si.has(Ri)) return [];
        return [Zi(Ri, `${Wi?`${ii[Ri]} -> ${ui[Ri]}`:String(ui[Ri])}${mi?` (via ${Ui[Ri]}..${ei[Ri]})`:""}`)]
      })).join(", ")
    }

    function zi(ii, ui, Ui) {
      return Object.fromEntries(vi.map((ei => [ei, Ui(ii[ei], ui[ei])])))
    }

    function Yi(ii) {
      var ui;
      const Ui = (null !== (ui = ii.getAttribute("class")) && void 0 !== ui ? ui : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ii.tagName.toLowerCase()}${Ui?`.${Ui}`:""}`
    }

    function di(ii, ui) {
      const Ui = [];
      for (let ei = ii.parentElement; null !== ei && Ui.length < Gi; ei = ei.parentElement) {
        const ii = ui(ei);
        "auto" !== ii && Ui.push(`${ii} on ${Yi(ei)}`)
      }
      return `${Yi(ii)} touch-action ${ui(ii)}${Ui.length>0?` (${Ui.join(", ")})`:""}`
    }
    class si {
      constructor(ii) {
        this.deps = ii, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ii = this.deps.now(),
            ui = ii - this.lastEventMs;
          if (ui < Wi && ii - this.burstStartMs < mi) return void(this.timer = setTimeout(this.settle, Wi - ui));
          this.timer = null;
          const Ui = this.deps.read(),
            {
              last: ei,
              innerScrolled: Ri,
              burstTouch: Gi
            } = this,
            Ii = zi(this.low, Ui, Math.min),
            Si = zi(this.high, Ui, Math.max);
          if (this.last = Ui, this.low = Ui, this.high = Ui, this.innerScrolled = null, Di = Ii, Zi = Si, vi.every((ii => Di[ii] === Zi[ii])) || !this.burstInGame || !this.deps.inGame()) return;
          var Di, Zi;
          if (this.lines === li) return this.capped = !0, void this.deps.log(`further changes unlogged: ${li} lines logged`);
          this.lines++;
          const Xi = null === Gi ? "no touch yet" : `touch on ${Gi.text}, ${Math.round(this.burstStartMs-Gi.atMs)} ms before`,
            di = null === Ri ? "" : `; inner scroll ${Yi(Ri)} scrollTop ${Pi(Ri.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ii-this.burstStartMs)} ms; ${Xi}${di}: ${Qi(ei,Ui,Ii,Si)}`)
        }, this.last = ii.read(), this.low = this.last, this.high = this.last, ii.log(`start: ${Xi(this.last)}`)
      }
      moved() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ui = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ii && (null === ui || !ii.contains(ui.target))) return;
        const Ui = this.deps.now();
        this.lastEventMs = Ui, null === this.timer && (this.burstStartMs = Ui, this.burstInGame = this.deps.inGame(), this.burstTouch = ui, this.timer = setTimeout(this.settle, Wi));
        const ei = this.deps.read();
        this.low = zi(this.low, ei, Math.min), this.high = zi(this.high, ei, Math.max), this.innerScrolled = null !== ii && void 0 !== ii ? ii : this.innerScrolled
      }
    }

    function Oi() {
      let ii = null;
      const ui = new si({
        read: Di,
        inGame: () => "inGame" === ei.c.get("gameState"),
        lastTouch: () => ii,
        log: ii => {
          (0, Ri.m)("scroll", ii)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ui => {
        if (ui.target instanceof Element) {
          const Ui = di(ui.target, (ii => getComputedStyle(ii).touchAction));
          ii = {
            target: ui.target,
            text: Ui,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ii => {
        ui.moved(ii.target instanceof Element ? ii.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Ui = () => {
        ui.moved()
      };
      window.addEventListener("resize", Ui, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Ui, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Ui, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);