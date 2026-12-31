export const id = 47;
export const ids = [47];
export const modules = {
  8549: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      e: () => hU,
      g: () => sU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(7203),
      dU = aU(7209);

    function HU(UU, pU, aU) {
      (0, EU.useLayoutEffect)((() => {
        const EU = document.documentElement.classList;
        return UU && (EU.add("TouchHotbar"), EU.toggle("TouchHotbarKeysAbove", "above" === pU), EU.toggle("TouchHotbarBagOnly", "bagOnly" === pU), EU.toggle("TouchHotbarHasBag", aU)), (0, XU.f)(), cU.n.Ov(dU.d), () => {
          EU.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, XU.f)(), (0, dU.q)()
        }
      }), [UU, pU, aU])
    }

    function sU(UU) {
      const pU = UU.documentElement.classList;
      return pU.contains("TouchHotbar") ? pU.contains("TouchHotbarKeysAbove") ? "above" : pU.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function hU(UU, pU, aU) {
      (0, EU.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", pU), cU.n.Ov(dU.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [pU]), (0, EU.useLayoutEffect)((() => {
        const pU = UU.current.closest(".BottomMiddleElements");
        return pU.classList.toggle("TouchInventoryOpen", aU), () => {
          pU.classList.remove("TouchInventoryOpen")
        }
      }), [UU, aU])
    }
  },
  8485: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      MAX_LINES: () => DU,
      TICK_MS: () => hU,
      startHudPlaceDebug: () => VU
    });
    var EU = aU(28),
      cU = aU(5271),
      XU = aU(8491),
      dU = aU(8543),
      HU = aU(8549),
      sU = aU(2387);
    const hU = 500,
      DU = 200,
      vU = 3;

    function AU(UU) {
      const pU = UU.createElement("div");
      pU.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", UU.body.appendChild(pU);
      const aU = pU.getBoundingClientRect().width;
      return pU.remove(), aU
    }

    function nU(UU, pU) {
      const aU = new Map;
      for (const cU of UU.querySelectorAll(`${XU.c}, .TouchInventoryKey`)) {
        const {
          left: UU,
          top: XU,
          width: dU,
          height: HU
        } = cU.getBoundingClientRect(), sU = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(cU.className);
        var EU;
        if (dU > 0 && null !== sU && "hidden" !== pU.getComputedStyle(cU).visibility) aU.set(null !== (EU = sU[1]) && void 0 !== EU ? EU : sU[2], [Math.round(UU + dU / 2), Math.round(XU + HU / 2), Math.round(dU)])
      }
      return aU
    }

    function MU(UU) {
      const pU = UU.defaultView;
      if (null === pU) return null;
      const aU = EU.e.get("deathScreenShown"),
        XU = (0, HU.g)(UU),
        sU = nU(UU, pU);
      if (aU ? null === XU && 0 === sU.size : 0 === sU.size || null !== UU.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: hU,
        innerHeight: DU
      } = pU;
      return {
        inputs: `win=${hU}x${DU} notch=${(0,cU.X)(EU.e.get("notchSize"),hU,DU).map((UU=>Math.round(UU))).join(",")} place=${null!==XU&&void 0!==XU?XU:"none"} fits=${(0,dU.g)(UU)} spare=${(0,dU.e)(UU,dU.b).toFixed(1)} unit=${AU(UU).toFixed(1)} dead=${aU?"yes":"no"}`,
        keys: sU
      }
    }

    function KU(UU, pU) {
      return void 0 === UU || pU.some(((pU, aU) => Math.abs(pU - UU[aU]) >= vU))
    }

    function VU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        pU = null;
      const aU = new Map;
      let EU = 0;
      const cU = setInterval((() => {
        const XU = MU(UU);
        if (null === XU) return;
        const dU = [...XU.keys],
          HU = dU.some((UU => {
            let [pU, EU] = UU;
            return KU(aU.get(pU), EU)
          }));
        if (XU.inputs === pU && !HU) return;
        pU = XU.inputs;
        for (const [UU, pU] of dU) aU.set(UU, pU);
        const hU = dU.map((UU => {
          let [pU, aU] = UU;
          return `${pU}:${aU.join(",")}`
        }));
        EU++, (0, sU.h)("hudplace", `${XU.inputs} keys=${hU.join(" ")||"none"}${EU===DU?" (last line this page)":""}`), EU === DU && clearInterval(cU)
      }), hU);
      return () => {
        clearInterval(cU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);