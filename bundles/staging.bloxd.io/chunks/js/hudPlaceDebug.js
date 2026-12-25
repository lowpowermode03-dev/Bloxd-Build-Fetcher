export const id = 47;
export const ids = [47];
export const modules = {
  7955: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      h: () => Dt,
      j: () => Yt
    });
    var kt = Bt(69),
      St = Bt(19),
      Nt = Bt(6545),
      gt = Bt(6548);

    function Lt(tt, rt, Bt) {
      (0, kt.useLayoutEffect)((() => {
        const kt = document.documentElement.classList;
        return tt && (kt.add("TouchHotbar"), kt.toggle("TouchHotbarKeysAbove", "above" === rt), kt.toggle("TouchHotbarBagOnly", "bagOnly" === rt), kt.toggle("TouchHotbarHasBag", Bt)), (0, Nt.g)(), St.g.Fx(gt.c), () => {
          kt.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Nt.g)(), (0, gt.n)()
        }
      }), [tt, rt, Bt])
    }

    function Yt(tt) {
      const rt = tt.documentElement.classList;
      return rt.contains("TouchHotbar") ? rt.contains("TouchHotbarKeysAbove") ? "above" : rt.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Dt(tt, rt, Bt) {
      (0, kt.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", rt), St.g.Fx(gt.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [rt]), (0, kt.useLayoutEffect)((() => {
        const rt = tt.current.closest(".BottomMiddleElements");
        return rt.classList.toggle("TouchInventoryOpen", Bt), () => {
          rt.classList.remove("TouchInventoryOpen")
        }
      }), [tt, Bt])
    }
  },
  7873: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      MAX_LINES: () => dt,
      TICK_MS: () => Dt,
      startHudPlaceDebug: () => Mt
    });
    var kt = Bt(13),
      St = Bt(4574),
      Nt = Bt(7880),
      gt = Bt(7950),
      Lt = Bt(7955),
      Yt = Bt(1652);
    const Dt = 500,
      dt = 200,
      xt = 3;

    function nt(tt) {
      const rt = tt.createElement("div");
      rt.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", tt.body.appendChild(rt);
      const Bt = rt.getBoundingClientRect().width;
      return rt.remove(), Bt
    }

    function Ut(tt) {
      const rt = tt.defaultView;
      if (null === rt) return null;
      const Bt = kt.e.get("deathScreenShown"),
        Yt = (0, Lt.j)(tt),
        Dt = function(tt, rt) {
          const Bt = new Map;
          for (const St of tt.querySelectorAll(`${Nt.b}, .TouchInventoryKey`)) {
            const {
              left: tt,
              top: Nt,
              width: gt,
              height: Lt
            } = St.getBoundingClientRect(), Yt = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(St.className);
            var kt;
            gt > 0 && null !== Yt && "hidden" !== rt.getComputedStyle(St).visibility && Bt.set(null !== (kt = Yt[1]) && void 0 !== kt ? kt : Yt[2], [Math.round(tt + gt / 2), Math.round(Nt + Lt / 2), Math.round(gt)])
          }
          return Bt
        }(tt, rt);
      if (Bt ? null === Yt && 0 === Dt.size : 0 === Dt.size || null !== tt.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: dt,
        innerHeight: xt
      } = rt;
      return {
        inputs: `win=${dt}x${xt} notch=${(0,St.O)(kt.e.get("notchSize"),dt,xt).map((tt=>Math.round(tt))).join(",")} place=${null!==Yt&&void 0!==Yt?Yt:"none"} fits=${(0,gt.h)(tt)} spare=${(0,gt.f)(tt,gt.b).toFixed(1)} unit=${nt(tt).toFixed(1)} dead=${Bt?"yes":"no"}`,
        keys: Dt
      }
    }

    function Mt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        rt = null;
      const Bt = new Map;
      let kt = 0;
      const St = setInterval((() => {
        const Nt = Ut(tt);
        if (null === Nt) return;
        const gt = [...Nt.keys],
          Lt = gt.some((tt => {
            let [rt, kt] = tt;
            return function(tt, rt) {
              return void 0 === tt || rt.some(((rt, Bt) => Math.abs(rt - tt[Bt]) >= xt))
            }(Bt.get(rt), kt)
          }));
        if (Nt.inputs === rt && !Lt) return;
        rt = Nt.inputs;
        for (const [tt, rt] of gt) Bt.set(tt, rt);
        const Dt = gt.map((tt => {
          let [rt, Bt] = tt;
          return `${rt}:${Bt.join(",")}`
        }));
        kt++, (0, Yt.l)("hudplace", `${Nt.inputs} keys=${Dt.join(" ")||"none"}${kt===dt?" (last line this page)":""}`), kt === dt && clearInterval(St)
      }), Dt);
      return () => {
        clearInterval(St)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);