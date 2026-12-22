export const id = 69;
export const ids = [69];
export const modules = {
  7590: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      MAX_LINES: () => Hk,
      MAX_SETTLE_MS: () => xk,
      SETTLE_MS: () => ck,
      ScrollDebugLog: () => qk,
      changeText: () => Uk,
      elementText: () => lk,
      fullStateText: () => Xk,
      startScrollDebug: () => Ck,
      touchedText: () => pk
    });
    var Qk = Gk(19),
      hk = Gk(1612);
    const ck = 300,
      xk = 2e3,
      Hk = 40,
      Jk = 2,
      dk = {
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
      Zk = Object.keys(dk),
      jk = new Set(["scrollHeight", "innerHeight"]);

    function Mk(kk, mk) {
      const Gk = 10 ** mk;
      return Math.round(kk * Gk) / Gk
    }

    function nk() {
      const kk = window.visualViewport;
      return {
        vvOffsetTop: Mk(kk.offsetTop, 1),
        vvOffsetLeft: Mk(kk.offsetLeft, 1),
        vvPageTop: Mk(kk.pageTop, 1),
        vvPageLeft: Mk(kk.pageLeft, 1),
        vvHeight: Mk(kk.height, 1),
        vvScale: Mk(kk.scale, 3),
        scrollX: Mk(window.scrollX, 1),
        scrollY: Mk(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function ek(kk, mk) {
      return `${dk[kk]} ${mk}`
    }

    function Xk(kk) {
      return Zk.map((mk => ek(mk, String(kk[mk])))).join(", ")
    }

    function Uk(kk, mk, Gk, Qk) {
      return Zk.flatMap((hk => {
        const ck = kk[hk] !== mk[hk],
          xk = Gk[hk] < Math.min(kk[hk], mk[hk]) || Qk[hk] > Math.max(kk[hk], mk[hk]);
        if (!ck && !xk && !jk.has(hk)) return [];
        return [ek(hk, `${ck?`${kk[hk]} -> ${mk[hk]}`:String(mk[hk])}${xk?` (via ${Gk[hk]}..${Qk[hk]})`:""}`)]
      })).join(", ")
    }

    function gk(kk, mk, Gk) {
      return Object.fromEntries(Zk.map((Qk => [Qk, Gk(kk[Qk], mk[Qk])])))
    }

    function lk(kk) {
      var mk;
      const Gk = (null !== (mk = kk.getAttribute("class")) && void 0 !== mk ? mk : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${kk.tagName.toLowerCase()}${Gk?`.${Gk}`:""}`
    }

    function pk(kk, mk) {
      const Gk = [];
      for (let Qk = kk.parentElement; null !== Qk && Gk.length < Jk; Qk = Qk.parentElement) {
        const kk = mk(Qk);
        "auto" !== kk && Gk.push(`${kk} on ${lk(Qk)}`)
      }
      return `${lk(kk)} touch-action ${mk(kk)}${Gk.length>0?` (${Gk.join(", ")})`:""}`
    }
    class qk {
      constructor(kk) {
        this.deps = kk, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const kk = this.deps.now(),
            mk = kk - this.lastEventMs;
          if (mk < ck && kk - this.burstStartMs < xk) return void(this.timer = setTimeout(this.settle, ck - mk));
          this.timer = null;
          const Gk = this.deps.read(),
            {
              last: Qk,
              innerScrolled: hk,
              burstTouch: Jk
            } = this,
            dk = gk(this.low, Gk, Math.min),
            jk = gk(this.high, Gk, Math.max);
          if (this.last = Gk, this.low = Gk, this.high = Gk, this.innerScrolled = null, nk = dk, ek = jk, Zk.every((kk => nk[kk] === ek[kk])) || !this.burstInGame || !this.deps.inGame()) return;
          var nk, ek;
          if (this.lines === Hk) return this.capped = !0, void this.deps.log(`further changes unlogged: ${Hk} lines logged`);
          this.lines++;
          const Xk = null === Jk ? "no touch yet" : `touch on ${Jk.text}, ${Math.round(this.burstStartMs-Jk.atMs)} ms before`,
            pk = null === hk ? "" : `; inner scroll ${lk(hk)} scrollTop ${Mk(hk.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(kk-this.burstStartMs)} ms; ${Xk}${pk}: ${Uk(Qk,Gk,dk,jk)}`)
        }, this.last = kk.read(), this.low = this.last, this.high = this.last, kk.log(`start: ${Xk(this.last)}`)
      }
      moved() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const mk = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== kk && (null === mk || !kk.contains(mk.target))) return;
        const Gk = this.deps.now();
        this.lastEventMs = Gk, null === this.timer && (this.burstStartMs = Gk, this.burstInGame = this.deps.inGame(), this.burstTouch = mk, this.timer = setTimeout(this.settle, ck));
        const Qk = this.deps.read();
        this.low = gk(this.low, Qk, Math.min), this.high = gk(this.high, Qk, Math.max), this.innerScrolled = null !== kk && void 0 !== kk ? kk : this.innerScrolled
      }
    }

    function Ck() {
      let kk = null;
      const mk = new qk({
        read: nk,
        inGame: () => "inGame" === Qk.b.get("gameState"),
        lastTouch: () => kk,
        log: kk => {
          (0, hk.m)("scroll", kk)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (mk => {
        if (mk.target instanceof Element) {
          const Gk = pk(mk.target, (kk => getComputedStyle(kk).touchAction));
          kk = {
            target: mk.target,
            text: Gk,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (kk => {
        mk.moved(kk.target instanceof Element ? kk.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const Gk = () => {
        mk.moved()
      };
      window.addEventListener("resize", Gk, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", Gk, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", Gk, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);