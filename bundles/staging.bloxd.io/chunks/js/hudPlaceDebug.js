export const id = 47;
export const ids = [47];
export const modules = {
  8379: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      g: () => Sw,
      j: () => Ww
    });
    var sw = xw(66),
      Kw = xw(17),
      ow = xw(6988),
      vw = xw(6990);

    function Ow(ww, dw, xw) {
      (0, sw.useLayoutEffect)((() => {
        const sw = document.documentElement.classList;
        return ww && (sw.add("TouchHotbar"), sw.toggle("TouchHotbarKeysAbove", "above" === dw), sw.toggle("TouchHotbarBagOnly", "bagOnly" === dw), sw.toggle("TouchHotbarHasBag", xw)), (0, ow.i)(), Kw.m.Mb(vw.b), () => {
          sw.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, ow.i)(), (0, vw.k)()
        }
      }), [ww, dw, xw])
    }

    function Ww(ww) {
      const dw = ww.documentElement.classList;
      return dw.contains("TouchHotbar") ? dw.contains("TouchHotbarKeysAbove") ? "above" : dw.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Sw(ww, dw, xw) {
      (0, sw.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", dw), Kw.m.Mb(vw.b), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [dw]), (0, sw.useLayoutEffect)((() => {
        const dw = ww.current.closest(".BottomMiddleElements");
        return dw.classList.toggle("TouchInventoryOpen", xw), () => {
          dw.classList.remove("TouchInventoryOpen")
        }
      }), [ww, xw])
    }
  },
  8308: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      MAX_LINES: () => Cw,
      TICK_MS: () => Sw,
      startHudPlaceDebug: () => Dw
    });
    var sw = xw(14),
      Kw = xw(5132),
      ow = xw(8313),
      vw = xw(8376),
      Ow = xw(8379),
      Ww = xw(2482);
    const Sw = 500,
      Cw = 200,
      Hw = 3;

    function bw(ww) {
      const dw = ww.createElement("div");
      dw.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", ww.body.appendChild(dw);
      const xw = dw.getBoundingClientRect().width;
      return dw.remove(), xw
    }

    function mw(ww) {
      const dw = ww.defaultView;
      if (null === dw) return null;
      const xw = sw.c.get("deathScreenShown"),
        Ww = (0, Ow.j)(ww),
        Sw = function(ww, dw) {
          const xw = new Map;
          for (const Kw of ww.querySelectorAll(`${ow.d}, .TouchInventoryKey`)) {
            const {
              left: ww,
              top: ow,
              width: vw,
              height: Ow
            } = Kw.getBoundingClientRect(), Ww = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(Kw.className);
            var sw;
            vw > 0 && null !== Ww && "hidden" !== dw.getComputedStyle(Kw).visibility && xw.set(null !== (sw = Ww[1]) && void 0 !== sw ? sw : Ww[2], [Math.round(ww + vw / 2), Math.round(ow + Ow / 2), Math.round(vw)])
          }
          return xw
        }(ww, dw);
      if (xw ? null === Ww && 0 === Sw.size : 0 === Sw.size || null !== ww.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: Cw,
        innerHeight: Hw
      } = dw;
      return {
        inputs: `win=${Cw}x${Hw} notch=${(0,Kw.R)(sw.c.get("notchSize"),Cw,Hw).map((ww=>Math.round(ww))).join(",")} place=${null!==Ww&&void 0!==Ww?Ww:"none"} fits=${(0,vw.g)(ww)} spare=${(0,vw.f)(ww,vw.d).toFixed(1)} unit=${bw(ww).toFixed(1)} dead=${xw?"yes":"no"}`,
        keys: Sw
      }
    }

    function Dw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        dw = null;
      const xw = new Map;
      let sw = 0;
      const Kw = setInterval((() => {
        const ow = mw(ww);
        if (null === ow) return;
        const vw = [...ow.keys],
          Ow = vw.some((ww => {
            let [dw, sw] = ww;
            return function(ww, dw) {
              return void 0 === ww || dw.some(((dw, xw) => Math.abs(dw - ww[xw]) >= Hw))
            }(xw.get(dw), sw)
          }));
        if (ow.inputs === dw && !Ow) return;
        dw = ow.inputs;
        for (const [ww, dw] of vw) xw.set(ww, dw);
        const Sw = vw.map((ww => {
          let [dw, xw] = ww;
          return `${dw}:${xw.join(",")}`
        }));
        sw++, (0, Ww.h)("hudplace", `${ow.inputs} keys=${Sw.join(" ")||"none"}${sw===Cw?" (last line this page)":""}`), sw === Cw && clearInterval(Kw)
      }), Sw);
      return () => {
        clearInterval(Kw)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);