export const id = 47;
export const ids = [47];
export const modules = {
  8405: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      e: () => cm,
      i: () => Ym
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(7056),
      nm = Qm(7065);

    function gm(mm, xm, Qm) {
      (0, am.useLayoutEffect)((() => {
        const am = document.documentElement.classList;
        return mm && (am.add("TouchHotbar"), am.toggle("TouchHotbarKeysAbove", "above" === xm), am.toggle("TouchHotbarBagOnly", "bagOnly" === xm), am.toggle("TouchHotbarHasBag", Qm)), (0, Om.j)(), Xm.k.LK(nm.e), () => {
          am.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Om.j)(), (0, nm.q)()
        }
      }), [mm, xm, Qm])
    }

    function Ym(mm) {
      const xm = mm.documentElement.classList;
      return xm.contains("TouchHotbar") ? xm.contains("TouchHotbarKeysAbove") ? "above" : xm.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function cm(mm, xm, Qm) {
      (0, am.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", xm), Xm.k.LK(nm.e), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [xm]), (0, am.useLayoutEffect)((() => {
        const xm = mm.current.closest(".BottomMiddleElements");
        return xm.classList.toggle("TouchInventoryOpen", Qm), () => {
          xm.classList.remove("TouchInventoryOpen")
        }
      }), [mm, Qm])
    }
  },
  8341: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      MAX_LINES: () => Km,
      TICK_MS: () => cm,
      startHudPlaceDebug: () => bm
    });
    var am = Qm(16),
      Xm = Qm(5222),
      Om = Qm(8349),
      nm = Qm(8401),
      gm = Qm(8405),
      Ym = Qm(2338);
    const cm = 500,
      Km = 200,
      ym = 3;

    function em(mm) {
      const xm = mm.createElement("div");
      xm.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", mm.body.appendChild(xm);
      const Qm = xm.getBoundingClientRect().width;
      return xm.remove(), Qm
    }

    function Fm(mm) {
      const xm = mm.defaultView;
      if (null === xm) return null;
      const Qm = am.e.get("deathScreenShown"),
        Ym = (0, gm.i)(mm),
        cm = function(mm, xm) {
          const Qm = new Map;
          for (const Xm of mm.querySelectorAll(`${Om.b}, .TouchInventoryKey`)) {
            const {
              left: mm,
              top: Om,
              width: nm,
              height: gm
            } = Xm.getBoundingClientRect(), Ym = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(Xm.className);
            var am;
            nm > 0 && null !== Ym && "hidden" !== xm.getComputedStyle(Xm).visibility && Qm.set(null !== (am = Ym[1]) && void 0 !== am ? am : Ym[2], [Math.round(mm + nm / 2), Math.round(Om + gm / 2), Math.round(nm)])
          }
          return Qm
        }(mm, xm);
      if (Qm ? null === Ym && 0 === cm.size : 0 === cm.size || null !== mm.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: Km,
        innerHeight: ym
      } = xm;
      return {
        inputs: `win=${Km}x${ym} notch=${(0,Xm.X)(am.e.get("notchSize"),Km,ym).map((mm=>Math.round(mm))).join(",")} place=${null!==Ym&&void 0!==Ym?Ym:"none"} fits=${(0,nm.j)(mm)} spare=${(0,nm.f)(mm,nm.d).toFixed(1)} unit=${em(mm).toFixed(1)} dead=${Qm?"yes":"no"}`,
        keys: cm
      }
    }

    function bm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        xm = null;
      const Qm = new Map;
      let am = 0;
      const Xm = setInterval((() => {
        const Om = Fm(mm);
        if (null === Om) return;
        const nm = [...Om.keys],
          gm = nm.some((mm => {
            let [xm, am] = mm;
            return function(mm, xm) {
              return void 0 === mm || xm.some(((xm, Qm) => Math.abs(xm - mm[Qm]) >= ym))
            }(Qm.get(xm), am)
          }));
        if (Om.inputs === xm && !gm) return;
        xm = Om.inputs;
        for (const [mm, xm] of nm) Qm.set(mm, xm);
        const cm = nm.map((mm => {
          let [xm, Qm] = mm;
          return `${xm}:${Qm.join(",")}`
        }));
        am++, (0, Ym.j)("hudplace", `${Om.inputs} keys=${cm.join(" ")||"none"}${am===Km?" (last line this page)":""}`), am === Km && clearInterval(Xm)
      }), cm);
      return () => {
        clearInterval(Xm)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);