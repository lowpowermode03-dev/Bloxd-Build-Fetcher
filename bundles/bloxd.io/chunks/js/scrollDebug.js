export const id = 70;
export const ids = [70];
export const modules = {
  7815: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      MAX_LINES: () => Lt,
      MAX_SETTLE_MS: () => gt,
      SETTLE_MS: () => Nt,
      ScrollDebugLog: () => Xt,
      changeText: () => Wt,
      elementText: () => Kt,
      fullStateText: () => it,
      startScrollDebug: () => Qt,
      touchedText: () => Zt
    });
    var kt = Bt(13),
      St = Bt(1652);
    const Nt = 300,
      gt = 2e3,
      Lt = 40,
      Yt = 2,
      Dt = {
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
      dt = Object.keys(Dt),
      xt = new Set(["scrollHeight", "innerHeight"]);

    function nt(tt, rt) {
      const Bt = 10 ** rt;
      return Math.round(tt * Bt) / Bt
    }

    function Ut() {
      const tt = window.visualViewport;
      return {
        vvOffsetTop: nt(tt.offsetTop, 1),
        vvOffsetLeft: nt(tt.offsetLeft, 1),
        vvPageTop: nt(tt.pageTop, 1),
        vvPageLeft: nt(tt.pageLeft, 1),
        vvHeight: nt(tt.height, 1),
        vvScale: nt(tt.scale, 3),
        scrollX: nt(window.scrollX, 1),
        scrollY: nt(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Mt(tt, rt) {
      return `${Dt[tt]} ${rt}`
    }

    function it(tt) {
      return dt.map((rt => Mt(rt, String(tt[rt])))).join(", ")
    }

    function Wt(tt, rt, Bt, kt) {
      return dt.flatMap((St => {
        const Nt = tt[St] !== rt[St],
          gt = Bt[St] < Math.min(tt[St], rt[St]) || kt[St] > Math.max(tt[St], rt[St]);
        if (!Nt && !gt && !xt.has(St)) return [];
        return [Mt(St, `${Nt?`${tt[St]} -> ${rt[St]}`:String(rt[St])}${gt?` (via ${Bt[St]}..${kt[St]})`:""}`)]
      })).join(", ")
    }

    function ft(tt, rt, Bt) {
      return Object.fromEntries(dt.map((kt => [kt, Bt(tt[kt], rt[kt])])))
    }

    function Kt(tt) {
      var rt;
      const Bt = (null !== (rt = tt.getAttribute("class")) && void 0 !== rt ? rt : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${tt.tagName.toLowerCase()}${Bt?`.${Bt}`:""}`
    }

    function Zt(tt, rt) {
      const Bt = [];
      for (let kt = tt.parentElement; null !== kt && Bt.length < Yt; kt = kt.parentElement) {
        const tt = rt(kt);
        "auto" !== tt && Bt.push(`${tt} on ${Kt(kt)}`)
      }
      return `${Kt(tt)} touch-action ${rt(tt)}${Bt.length>0?` (${Bt.join(", ")})`:""}`
    }
    class Xt {
      constructor(tt) {
        this.deps = tt, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const tt = this.deps.now(),
            rt = tt - this.lastEventMs;
          if (rt < Nt && tt - this.burstStartMs < gt) return void(this.timer = setTimeout(this.settle, Nt - rt));
          this.timer = null;
          const Bt = this.deps.read(),
            {
              last: kt,
              innerScrolled: St,
              burstTouch: Yt
            } = this,
            Dt = ft(this.low, Bt, Math.min),
            xt = ft(this.high, Bt, Math.max);
          if (this.last = Bt, this.low = Bt, this.high = Bt, this.innerScrolled = null, Ut = Dt, Mt = xt, dt.every((tt => Ut[tt] === Mt[tt])) || !this.burstInGame || !this.deps.inGame()) return;
          var Ut, Mt;
          if (this.lines === Lt) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Lt} lines logged`);
          this.lines++;
          const it = null === Yt ? "no touch yet" : `touch on ${Yt.text}, ${Math.round(this.burstStartMs-Yt.atMs)} ms before`,
            Zt = null === St ? "" : `; inner scroll ${Kt(St)} scrollTop ${nt(St.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(tt-this.burstStartMs)} ms; ${it}${Zt}: ${Wt(kt,Bt,Dt,xt)}`)
        }, this.last = tt.read(), this.low = this.last, this.high = this.last, tt.log(`start: ${it(this.last)}`)
      }
      moved() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const rt = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== tt && (null === rt || !tt.contains(rt.target))) return;
        const Bt = this.deps.now();
        this.lastEventMs = Bt, null === this.timer && (this.burstStartMs = Bt, this.burstInGame = this.deps.inGame(), this.burstTouch = rt, this.timer = setTimeout(this.settle, Nt));
        const kt = this.deps.read();
        this.low = ft(this.low, kt, Math.min), this.high = ft(this.high, kt, Math.max), this.innerScrolled = null !== tt && void 0 !== tt ? tt : this.innerScrolled
      }
    }

    function Qt() {
      let tt = null;
      const rt = new Xt({
        read: Ut,
        inGame: () => "inGame" === kt.e.get("gameState"),
        lastTouch: () => tt,
        log: tt => {
          (0, St.l)("scroll", tt)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (rt => {
        if (rt.target instanceof Element) {
          const Bt = Zt(rt.target, (tt => getComputedStyle(tt).touchAction));
          tt = {
            target: rt.target,
            text: Bt,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (tt => {
        rt.moved(tt.target instanceof Element ? tt.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Bt = () => {
        rt.moved()
      };
      window.addEventListener("resize", Bt, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Bt, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Bt, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);