export const id = 71;
export const ids = [71];
export const modules = {
  8254: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MAX_LINES: () => Ow,
      MAX_SETTLE_MS: () => vw,
      SETTLE_MS: () => ow,
      ScrollDebugLog: () => Iw,
      changeText: () => tw,
      elementText: () => nw,
      fullStateText: () => Yw,
      startScrollDebug: () => Nw,
      touchedText: () => Vw
    });
    var sw = xw(14),
      Kw = xw(2482);
    const ow = 300,
      vw = 2e3,
      Ow = 40,
      Ww = 2,
      Sw = {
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
      Cw = Object.keys(Sw),
      Hw = new Set(["scrollHeight", "innerHeight"]);

    function bw(ww, dw) {
      const xw = 10 ** dw;
      return Math.round(ww * xw) / xw
    }

    function mw() {
      const ww = window.visualViewport;
      return {
        vvOffsetTop: bw(ww.offsetTop, 1),
        vvOffsetLeft: bw(ww.offsetLeft, 1),
        vvPageTop: bw(ww.pageTop, 1),
        vvPageLeft: bw(ww.pageLeft, 1),
        vvHeight: bw(ww.height, 1),
        vvScale: bw(ww.scale, 3),
        scrollX: bw(window.scrollX, 1),
        scrollY: bw(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Dw(ww, dw) {
      return `${Sw[ww]} ${dw}`
    }

    function Yw(ww) {
      return Cw.map((dw => Dw(dw, String(ww[dw])))).join(", ")
    }

    function tw(ww, dw, xw, sw) {
      return Cw.flatMap((Kw => {
        const ow = ww[Kw] !== dw[Kw],
          vw = xw[Kw] < Math.min(ww[Kw], dw[Kw]) || sw[Kw] > Math.max(ww[Kw], dw[Kw]);
        if (!ow && !vw && !Hw.has(Kw)) return [];
        return [Dw(Kw, `${ow?`${ww[Kw]} -> ${dw[Kw]}`:String(dw[Kw])}${vw?` (via ${xw[Kw]}..${sw[Kw]})`:""}`)]
      })).join(", ")
    }

    function Mw(ww, dw, xw) {
      return Object.fromEntries(Cw.map((sw => [sw, xw(ww[sw], dw[sw])])))
    }

    function nw(ww) {
      var dw;
      const xw = (null !== (dw = ww.getAttribute("class")) && void 0 !== dw ? dw : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${ww.tagName.toLowerCase()}${xw?`.${xw}`:""}`
    }

    function Vw(ww, dw) {
      const xw = [];
      for (let sw = ww.parentElement; null !== sw && xw.length < Ww; sw = sw.parentElement) {
        const ww = dw(sw);
        "auto" !== ww && xw.push(`${ww} on ${nw(sw)}`)
      }
      return `${nw(ww)} touch-action ${dw(ww)}${xw.length>0?` (${xw.join(", ")})`:""}`
    }
    class Iw {
      constructor(ww) {
        this.deps = ww, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const ww = this.deps.now(),
            dw = ww - this.lastEventMs;
          if (dw < ow && ww - this.burstStartMs < vw) return void(this.timer = setTimeout(this.settle, ow - dw));
          this.timer = null;
          const xw = this.deps.read(),
            {
              last: sw,
              innerScrolled: Kw,
              burstTouch: Ww
            } = this,
            Sw = Mw(this.low, xw, Math.min),
            Hw = Mw(this.high, xw, Math.max);
          if (this.last = xw, this.low = xw, this.high = xw, this.innerScrolled = null, mw = Sw, Dw = Hw, Cw.every((ww => mw[ww] === Dw[ww])) || !this.burstInGame || !this.deps.inGame()) return;
          var mw, Dw;
          if (this.lines === Ow) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Ow} lines logged`);
          this.lines++;
          const Yw = null === Ww ? "no touch yet" : `touch on ${Ww.text}, ${Math.round(this.burstStartMs-Ww.atMs)} ms before`,
            Vw = null === Kw ? "" : `; inner scroll ${nw(Kw)} scrollTop ${bw(Kw.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(ww-this.burstStartMs)} ms; ${Yw}${Vw}: ${tw(sw,xw,Sw,Hw)}`)
        }, this.last = ww.read(), this.low = this.last, this.high = this.last, ww.log(`start: ${Yw(this.last)}`)
      }
      moved() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const dw = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== ww && (null === dw || !ww.contains(dw.target))) return;
        const xw = this.deps.now();
        this.lastEventMs = xw, null === this.timer && (this.burstStartMs = xw, this.burstInGame = this.deps.inGame(), this.burstTouch = dw, this.timer = setTimeout(this.settle, ow));
        const sw = this.deps.read();
        this.low = Mw(this.low, sw, Math.min), this.high = Mw(this.high, sw, Math.max), this.innerScrolled = null !== ww && void 0 !== ww ? ww : this.innerScrolled
      }
    }

    function Nw() {
      let ww = null;
      const dw = new Iw({
        read: mw,
        inGame: () => "inGame" === sw.c.get("gameState"),
        lastTouch: () => ww,
        log: ww => {
          (0, Kw.h)("scroll", ww)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (dw => {
        if (dw.target instanceof Element) {
          const xw = Vw(dw.target, (ww => getComputedStyle(ww).touchAction));
          ww = {
            target: dw.target,
            text: xw,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (ww => {
        dw.moved(ww.target instanceof Element ? ww.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const xw = () => {
        dw.moved()
      };
      window.addEventListener("resize", xw, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", xw, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", xw, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);