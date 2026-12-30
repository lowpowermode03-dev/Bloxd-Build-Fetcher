export const id = 47;
export const ids = [47];
export const modules = {
  8487: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      e: () => QK,
      g: () => rK
    });
    var pK = iK(59),
      aK = iK(29),
      AK = iK(7056),
      XK = iK(7061);

    function VK(KK, wK, iK) {
      (0, pK.useLayoutEffect)((() => {
        const pK = document.documentElement.classList;
        return KK && (pK.add("TouchHotbar"), pK.toggle("TouchHotbarKeysAbove", "above" === wK), pK.toggle("TouchHotbarBagOnly", "bagOnly" === wK), pK.toggle("TouchHotbarHasBag", iK)), (0, AK.f)(), aK.m.OU(XK.d), () => {
          pK.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, AK.f)(), (0, XK.o)()
        }
      }), [KK, wK, iK])
    }

    function rK(KK) {
      const wK = KK.documentElement.classList;
      return wK.contains("TouchHotbar") ? wK.contains("TouchHotbarKeysAbove") ? "above" : wK.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function QK(KK, wK, iK) {
      (0, pK.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", wK), aK.m.OU(XK.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [wK]), (0, pK.useLayoutEffect)((() => {
        const wK = KK.current.closest(".BottomMiddleElements");
        return wK.classList.toggle("TouchInventoryOpen", iK), () => {
          wK.classList.remove("TouchInventoryOpen")
        }
      }), [KK, iK])
    }
  },
  8422: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      MAX_LINES: () => WK,
      TICK_MS: () => QK,
      startHudPlaceDebug: () => jK
    });
    var pK = iK(26),
      aK = iK(5157),
      AK = iK(8427),
      XK = iK(8478),
      VK = iK(8487),
      rK = iK(2373);
    const QK = 500,
      WK = 200,
      UK = 3;

    function vK(KK) {
      const wK = KK.createElement("div");
      wK.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", KK.body.appendChild(wK);
      const iK = wK.getBoundingClientRect().width;
      return wK.remove(), iK
    }

    function sK(KK) {
      const wK = KK.defaultView;
      if (null === wK) return null;
      const iK = pK.e.get("deathScreenShown"),
        rK = (0, VK.g)(KK),
        QK = function(KK, wK) {
          const iK = new Map;
          for (const aK of KK.querySelectorAll(`${AK.e}, .TouchInventoryKey`)) {
            const {
              left: KK,
              top: AK,
              width: XK,
              height: VK
            } = aK.getBoundingClientRect(), rK = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(aK.className);
            var pK;
            XK > 0 && null !== rK && "hidden" !== wK.getComputedStyle(aK).visibility && iK.set(null !== (pK = rK[1]) && void 0 !== pK ? pK : rK[2], [Math.round(KK + XK / 2), Math.round(AK + VK / 2), Math.round(XK)])
          }
          return iK
        }(KK, wK);
      if (iK ? null === rK && 0 === QK.size : 0 === QK.size || null !== KK.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: WK,
        innerHeight: UK
      } = wK;
      return {
        inputs: `win=${WK}x${UK} notch=${(0,aK.S)(pK.e.get("notchSize"),WK,UK).map((KK=>Math.round(KK))).join(",")} place=${null!==rK&&void 0!==rK?rK:"none"} fits=${(0,XK.j)(KK)} spare=${(0,XK.g)(KK,XK.e).toFixed(1)} unit=${vK(KK).toFixed(1)} dead=${iK?"yes":"no"}`,
        keys: QK
      }
    }

    function jK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        wK = null;
      const iK = new Map;
      let pK = 0;
      const aK = setInterval((() => {
        const AK = sK(KK);
        if (null === AK) return;
        const XK = [...AK.keys],
          VK = XK.some((KK => {
            let [wK, pK] = KK;
            return function(KK, wK) {
              return void 0 === KK || wK.some(((wK, iK) => Math.abs(wK - KK[iK]) >= UK))
            }(iK.get(wK), pK)
          }));
        if (AK.inputs === wK && !VK) return;
        wK = AK.inputs;
        for (const [KK, wK] of XK) iK.set(KK, wK);
        const QK = XK.map((KK => {
          let [wK, iK] = KK;
          return `${wK}:${iK.join(",")}`
        }));
        pK++, (0, rK.l)("hudplace", `${AK.inputs} keys=${QK.join(" ")||"none"}${pK===WK?" (last line this page)":""}`), pK === WK && clearInterval(aK)
      }), QK);
      return () => {
        clearInterval(aK)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);