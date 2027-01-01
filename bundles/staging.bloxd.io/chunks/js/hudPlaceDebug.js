export const id = 47;
export const ids = [47];
export const modules = {
  8575: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      g: () => GC,
      k: () => kC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(7219),
      gC = zC(7226);

    function yC(CC, FC, zC) {
      (0, IC.useLayoutEffect)((() => {
        const IC = document.documentElement.classList;
        return CC && (IC.add("TouchHotbar"), IC.toggle("TouchHotbarKeysAbove", "above" === FC), IC.toggle("TouchHotbarBagOnly", "bagOnly" === FC), IC.toggle("TouchHotbarHasBag", zC)), (0, cC.h)(), wC.k.sp(gC.c), () => {
          IC.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, cC.h)(), (0, gC.u)()
        }
      }), [CC, FC, zC])
    }

    function kC(CC) {
      const FC = CC.documentElement.classList;
      return FC.contains("TouchHotbar") ? FC.contains("TouchHotbarKeysAbove") ? "above" : FC.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function GC(CC, FC, zC) {
      (0, IC.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", FC), wC.k.sp(gC.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [FC]), (0, IC.useLayoutEffect)((() => {
        const FC = CC.current.closest(".BottomMiddleElements");
        return FC.classList.toggle("TouchInventoryOpen", zC), () => {
          FC.classList.remove("TouchInventoryOpen")
        }
      }), [CC, zC])
    }
  },
  8513: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      MAX_LINES: () => vC,
      TICK_MS: () => GC,
      startHudPlaceDebug: () => tC
    });
    var IC = zC(29),
      wC = zC(5257),
      cC = zC(8516),
      gC = zC(8568),
      yC = zC(8575),
      kC = zC(2370);
    const GC = 500,
      vC = 200,
      pC = 3;

    function nC(CC) {
      const FC = CC.createElement("div");
      FC.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", CC.body.appendChild(FC);
      const zC = FC.getBoundingClientRect().width;
      return FC.remove(), zC
    }

    function MC(CC, FC) {
      const zC = new Map;
      for (const wC of CC.querySelectorAll(`${cC.b}, .TouchInventoryKey`)) {
        const {
          left: CC,
          top: cC,
          width: gC,
          height: yC
        } = wC.getBoundingClientRect(), kC = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(wC.className);
        var IC;
        if (gC > 0 && null !== kC && "hidden" !== FC.getComputedStyle(wC).visibility) zC.set(null !== (IC = kC[1]) && void 0 !== IC ? IC : kC[2], [Math.round(CC + gC / 2), Math.round(cC + yC / 2), Math.round(gC)])
      }
      return zC
    }

    function NC(CC) {
      const FC = CC.defaultView;
      if (null === FC) return null;
      const zC = IC.b.get("deathScreenShown"),
        cC = (0, yC.k)(CC),
        kC = MC(CC, FC);
      if (zC ? null === cC && 0 === kC.size : 0 === kC.size || null !== CC.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: GC,
        innerHeight: vC
      } = FC;
      return {
        inputs: `win=${GC}x${vC} notch=${(0,wC.O)(IC.b.get("notchSize"),GC,vC).map((CC=>Math.round(CC))).join(",")} place=${null!==cC&&void 0!==cC?cC:"none"} fits=${(0,gC.j)(CC)} spare=${(0,gC.h)(CC,gC.d).toFixed(1)} unit=${nC(CC).toFixed(1)} dead=${zC?"yes":"no"}`,
        keys: kC
      }
    }

    function iC(CC, FC) {
      return void 0 === CC || FC.some(((FC, zC) => Math.abs(FC - CC[zC]) >= pC))
    }

    function tC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        FC = null;
      const zC = new Map;
      let IC = 0;
      const wC = setInterval((() => {
        const cC = NC(CC);
        if (null === cC) return;
        const gC = [...cC.keys],
          yC = gC.some((CC => {
            let [FC, IC] = CC;
            return iC(zC.get(FC), IC)
          }));
        if (cC.inputs === FC && !yC) return;
        FC = cC.inputs;
        for (const [CC, FC] of gC) zC.set(CC, FC);
        const GC = gC.map((CC => {
          let [FC, zC] = CC;
          return `${FC}:${zC.join(",")}`
        }));
        IC++, (0, kC.l)("hudplace", `${cC.inputs} keys=${GC.join(" ")||"none"}${IC===vC?" (last line this page)":""}`), IC === vC && clearInterval(wC)
      }), GC);
      return () => {
        clearInterval(wC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);