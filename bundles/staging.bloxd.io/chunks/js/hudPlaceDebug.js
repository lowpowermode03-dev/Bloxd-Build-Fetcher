export const id = 47;
export const ids = [47];
export const modules = {
  8421: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      e: () => Lm,
      i: () => Pm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(7026),
      Dm = Um(7033);

    function Bm(mm, Hm, Um) {
      (0, dm.useLayoutEffect)((() => {
        const dm = document.documentElement.classList;
        return mm && (dm.add("TouchHotbar"), dm.toggle("TouchHotbarKeysAbove", "above" === Hm), dm.toggle("TouchHotbarBagOnly", "bagOnly" === Hm), dm.toggle("TouchHotbarHasBag", Um)), (0, Am.g)(), xm.l.Oh(Dm.e), () => {
          dm.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Am.g)(), (0, Dm.q)()
        }
      }), [mm, Hm, Um])
    }

    function Pm(mm) {
      const Hm = mm.documentElement.classList;
      return Hm.contains("TouchHotbar") ? Hm.contains("TouchHotbarKeysAbove") ? "above" : Hm.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Lm(mm, Hm, Um) {
      (0, dm.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", Hm), xm.l.Oh(Dm.e), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [Hm]), (0, dm.useLayoutEffect)((() => {
        const Hm = mm.current.closest(".BottomMiddleElements");
        return Hm.classList.toggle("TouchInventoryOpen", Um), () => {
          Hm.classList.remove("TouchInventoryOpen")
        }
      }), [mm, Um])
    }
  },
  8349: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      MAX_LINES: () => Fm,
      TICK_MS: () => Lm,
      startHudPlaceDebug: () => km
    });
    var dm = Um(14),
      xm = Um(5096),
      Am = Um(8356),
      Dm = Um(8415),
      Bm = Um(8421),
      Pm = Um(2342);
    const Lm = 500,
      Fm = 200,
      hm = 3;

    function bm(mm) {
      const Hm = mm.createElement("div");
      Hm.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", mm.body.appendChild(Hm);
      const Um = Hm.getBoundingClientRect().width;
      return Hm.remove(), Um
    }

    function am(mm) {
      const Hm = mm.defaultView;
      if (null === Hm) return null;
      const Um = dm.d.get("deathScreenShown"),
        Pm = (0, Bm.i)(mm),
        Lm = function(mm, Hm) {
          const Um = new Map;
          for (const xm of mm.querySelectorAll(`${Am.e}, .TouchInventoryKey`)) {
            const {
              left: mm,
              top: Am,
              width: Dm,
              height: Bm
            } = xm.getBoundingClientRect(), Pm = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(xm.className);
            var dm;
            Dm > 0 && null !== Pm && "hidden" !== Hm.getComputedStyle(xm).visibility && Um.set(null !== (dm = Pm[1]) && void 0 !== dm ? dm : Pm[2], [Math.round(mm + Dm / 2), Math.round(Am + Bm / 2), Math.round(Dm)])
          }
          return Um
        }(mm, Hm);
      if (Um ? null === Pm && 0 === Lm.size : 0 === Lm.size || null !== mm.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: Fm,
        innerHeight: hm
      } = Hm;
      return {
        inputs: `win=${Fm}x${hm} notch=${(0,xm.O)(dm.d.get("notchSize"),Fm,hm).map((mm=>Math.round(mm))).join(",")} place=${null!==Pm&&void 0!==Pm?Pm:"none"} fits=${(0,Dm.i)(mm)} spare=${(0,Dm.f)(mm,Dm.c).toFixed(1)} unit=${bm(mm).toFixed(1)} dead=${Um?"yes":"no"}`,
        keys: Lm
      }
    }

    function km() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        Hm = null;
      const Um = new Map;
      let dm = 0;
      const xm = setInterval((() => {
        const Am = am(mm);
        if (null === Am) return;
        const Dm = [...Am.keys],
          Bm = Dm.some((mm => {
            let [Hm, dm] = mm;
            return function(mm, Hm) {
              return void 0 === mm || Hm.some(((Hm, Um) => Math.abs(Hm - mm[Um]) >= hm))
            }(Um.get(Hm), dm)
          }));
        if (Am.inputs === Hm && !Bm) return;
        Hm = Am.inputs;
        for (const [mm, Hm] of Dm) Um.set(mm, Hm);
        const Lm = Dm.map((mm => {
          let [Hm, Um] = mm;
          return `${Hm}:${Um.join(",")}`
        }));
        dm++, (0, Pm.j)("hudplace", `${Am.inputs} keys=${Lm.join(" ")||"none"}${dm===Fm?" (last line this page)":""}`), dm === Fm && clearInterval(xm)
      }), Lm);
      return () => {
        clearInterval(xm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);