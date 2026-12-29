export const id = 71;
export const ids = [71];
export const modules = {
  8129: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MAX_LINES: () => vh,
      MAX_SETTLE_MS: () => Oh,
      SETTLE_MS: () => kh,
      ScrollDebugLog: () => wh,
      changeText: () => fh,
      elementText: () => Kh,
      fullStateText: () => th,
      startScrollDebug: () => lh,
      touchedText: () => mh
    });
    var xh = Bh(19),
      Vh = Bh(2275);
    const kh = 300,
      Oh = 2e3,
      vh = 40,
      Zh = 2,
      Rh = {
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
      nh = Object.keys(Rh),
      oh = new Set(["scrollHeight", "innerHeight"]);

    function Wh(hh, bh) {
      const Bh = 10 ** bh;
      return Math.round(hh * Bh) / Bh
    }

    function Th() {
      const hh = window.visualViewport;
      return {
        vvOffsetTop: Wh(hh.offsetTop, 1),
        vvOffsetLeft: Wh(hh.offsetLeft, 1),
        vvPageTop: Wh(hh.pageTop, 1),
        vvPageLeft: Wh(hh.pageLeft, 1),
        vvHeight: Wh(hh.height, 1),
        vvScale: Wh(hh.scale, 3),
        scrollX: Wh(window.scrollX, 1),
        scrollY: Wh(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function Hh(hh, bh) {
      return `${Rh[hh]} ${bh}`
    }

    function th(hh) {
      return nh.map((bh => Hh(bh, String(hh[bh])))).join(", ")
    }

    function fh(hh, bh, Bh, xh) {
      return nh.flatMap((Vh => {
        const kh = hh[Vh] !== bh[Vh],
          Oh = Bh[Vh] < Math.min(hh[Vh], bh[Vh]) || xh[Vh] > Math.max(hh[Vh], bh[Vh]);
        if (!kh && !Oh && !oh.has(Vh)) return [];
        return [Hh(Vh, `${kh?`${hh[Vh]} -> ${bh[Vh]}`:String(bh[Vh])}${Oh?` (via ${Bh[Vh]}..${xh[Vh]})`:""}`)]
      })).join(", ")
    }

    function Xh(hh, bh, Bh) {
      return Object.fromEntries(nh.map((xh => [xh, Bh(hh[xh], bh[xh])])))
    }

    function Kh(hh) {
      var bh;
      const Bh = (null !== (bh = hh.getAttribute("class")) && void 0 !== bh ? bh : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${hh.tagName.toLowerCase()}${Bh?`.${Bh}`:""}`
    }

    function mh(hh, bh) {
      const Bh = [];
      for (let xh = hh.parentElement; null !== xh && Bh.length < Zh; xh = xh.parentElement) {
        const hh = bh(xh);
        "auto" !== hh && Bh.push(`${hh} on ${Kh(xh)}`)
      }
      return `${Kh(hh)} touch-action ${bh(hh)}${Bh.length>0?` (${Bh.join(", ")})`:""}`
    }
    class wh {
      constructor(hh) {
        this.deps = hh, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const hh = this.deps.now(),
            bh = hh - this.lastEventMs;
          if (bh < kh && hh - this.burstStartMs < Oh) return void(this.timer = setTimeout(this.settle, kh - bh));
          this.timer = null;
          const Bh = this.deps.read(),
            {
              last: xh,
              innerScrolled: Vh,
              burstTouch: Zh
            } = this,
            Rh = Xh(this.low, Bh, Math.min),
            oh = Xh(this.high, Bh, Math.max);
          if (this.last = Bh, this.low = Bh, this.high = Bh, this.innerScrolled = null, Th = Rh, Hh = oh, nh.every((hh => Th[hh] === Hh[hh])) || !this.burstInGame || !this.deps.inGame()) return;
          var Th, Hh;
          if (this.lines === vh) return this.capped = !0, void this.deps.log(`further changes unlogged: ${vh} lines logged`);
          this.lines++;
          const th = null === Zh ? "no touch yet" : `touch on ${Zh.text}, ${Math.round(this.burstStartMs-Zh.atMs)} ms before`,
            mh = null === Vh ? "" : `; inner scroll ${Kh(Vh)} scrollTop ${Wh(Vh.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(hh-this.burstStartMs)} ms; ${th}${mh}: ${fh(xh,Bh,Rh,oh)}`)
        }, this.last = hh.read(), this.low = this.last, this.high = this.last, hh.log(`start: ${th(this.last)}`)
      }
      moved() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const bh = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== hh && (null === bh || !hh.contains(bh.target))) return;
        const Bh = this.deps.now();
        this.lastEventMs = Bh, null === this.timer && (this.burstStartMs = Bh, this.burstInGame = this.deps.inGame(), this.burstTouch = bh, this.timer = setTimeout(this.settle, kh));
        const xh = this.deps.read();
        this.low = Xh(this.low, xh, Math.min), this.high = Xh(this.high, xh, Math.max), this.innerScrolled = null !== hh && void 0 !== hh ? hh : this.innerScrolled
      }
    }

    function lh() {
      let hh = null;
      const bh = new wh({
        read: Th,
        inGame: () => "inGame" === xh.d.get("gameState"),
        lastTouch: () => hh,
        log: hh => {
          (0, Vh.h)("scroll", hh)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (bh => {
        if (bh.target instanceof Element) {
          const Bh = mh(bh.target, (hh => getComputedStyle(hh).touchAction));
          hh = {
            target: bh.target,
            text: Bh,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (hh => {
        bh.moved(hh.target instanceof Element ? hh.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Bh = () => {
        bh.moved()
      };
      window.addEventListener("resize", Bh, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Bh, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Bh, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);