export const id = 47;
export const ids = [47];
export const modules = {
  8428: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => sD,
      j: () => nD
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(7110),
      TD = aD(7116);

    function vD(DD, ED, aD) {
      (0, cD.useLayoutEffect)((() => {
        const cD = document.documentElement.classList;
        return DD && (cD.add("TouchHotbar"), cD.toggle("TouchHotbarKeysAbove", "above" === ED), cD.toggle("TouchHotbarBagOnly", "bagOnly" === ED), cD.toggle("TouchHotbarHasBag", aD)), (0, kD.j)(), mD.l.Ou(TD.c), () => {
          cD.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, kD.j)(), (0, TD.r)()
        }
      }), [DD, ED, aD])
    }

    function nD(DD) {
      const ED = DD.documentElement.classList;
      return ED.contains("TouchHotbar") ? ED.contains("TouchHotbarKeysAbove") ? "above" : ED.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function sD(DD, ED, aD) {
      (0, cD.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ED), mD.l.Ou(TD.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ED]), (0, cD.useLayoutEffect)((() => {
        const ED = DD.current.closest(".BottomMiddleElements");
        return ED.classList.toggle("TouchInventoryOpen", aD), () => {
          ED.classList.remove("TouchInventoryOpen")
        }
      }), [DD, aD])
    }
  },
  8358: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MAX_LINES: () => ID,
      TICK_MS: () => sD,
      startHudPlaceDebug: () => CD
    });
    var cD = aD(25),
      mD = aD(5132),
      kD = aD(8366),
      TD = aD(8422),
      vD = aD(8428),
      nD = aD(2381);
    const sD = 500,
      ID = 200,
      uD = 3;

    function yD(DD) {
      const ED = DD.createElement("div");
      ED.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", DD.body.appendChild(ED);
      const aD = ED.getBoundingClientRect().width;
      return ED.remove(), aD
    }

    function SD(DD) {
      const ED = DD.defaultView;
      if (null === ED) return null;
      const aD = cD.d.get("deathScreenShown"),
        nD = (0, vD.j)(DD),
        sD = function(DD, ED) {
          const aD = new Map;
          for (const mD of DD.querySelectorAll(`${kD.b}, .TouchInventoryKey`)) {
            const {
              left: DD,
              top: kD,
              width: TD,
              height: vD
            } = mD.getBoundingClientRect(), nD = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(mD.className);
            var cD;
            TD > 0 && null !== nD && "hidden" !== ED.getComputedStyle(mD).visibility && aD.set(null !== (cD = nD[1]) && void 0 !== cD ? cD : nD[2], [Math.round(DD + TD / 2), Math.round(kD + vD / 2), Math.round(TD)])
          }
          return aD
        }(DD, ED);
      if (aD ? null === nD && 0 === sD.size : 0 === sD.size || null !== DD.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: ID,
        innerHeight: uD
      } = ED;
      return {
        inputs: `win=${ID}x${uD} notch=${(0,mD.O)(cD.d.get("notchSize"),ID,uD).map((DD=>Math.round(DD))).join(",")} place=${null!==nD&&void 0!==nD?nD:"none"} fits=${(0,TD.g)(DD)} spare=${(0,TD.e)(DD,TD.b).toFixed(1)} unit=${yD(DD).toFixed(1)} dead=${aD?"yes":"no"}`,
        keys: sD
      }
    }

    function CD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        ED = null;
      const aD = new Map;
      let cD = 0;
      const mD = setInterval((() => {
        const kD = SD(DD);
        if (null === kD) return;
        const TD = [...kD.keys],
          vD = TD.some((DD => {
            let [ED, cD] = DD;
            return function(DD, ED) {
              return void 0 === DD || ED.some(((ED, aD) => Math.abs(ED - DD[aD]) >= uD))
            }(aD.get(ED), cD)
          }));
        if (kD.inputs === ED && !vD) return;
        ED = kD.inputs;
        for (const [DD, ED] of TD) aD.set(DD, ED);
        const sD = TD.map((DD => {
          let [ED, aD] = DD;
          return `${ED}:${aD.join(",")}`
        }));
        cD++, (0, nD.k)("hudplace", `${kD.inputs} keys=${sD.join(" ")||"none"}${cD===ID?" (last line this page)":""}`), cD === ID && clearInterval(mD)
      }), sD);
      return () => {
        clearInterval(mD)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);