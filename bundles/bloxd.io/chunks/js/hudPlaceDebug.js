export const id = 47;
export const ids = [47];
export const modules = {
  7977: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => li,
      h: () => Ii,
      i: () => Gi
    });
    var ei = Ui(80),
      Ri = Ui(31),
      Wi = Ui(6706),
      mi = Ui(6713);

    function li(ii, ui, Ui) {
      (0, ei.useLayoutEffect)((() => {
        const ei = document.documentElement.classList;
        return ii && (ei.add("TouchHotbar"), ei.toggle("TouchHotbarKeysAbove", "above" === ui), ei.toggle("TouchHotbarBagOnly", "bagOnly" === ui), ei.toggle("TouchHotbarHasBag", Ui)), (0, Wi.j)(), Ri.h.dS(mi.d), () => {
          ei.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Wi.j)(), (0, mi.p)()
        }
      }), [ii, ui, Ui])
    }

    function Gi(ii) {
      const ui = ii.documentElement.classList;
      return ui.contains("TouchHotbar") ? ui.contains("TouchHotbarKeysAbove") ? "above" : ui.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Ii(ii, ui, Ui) {
      (0, ei.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ui), Ri.h.dS(mi.d), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ui]), (0, ei.useLayoutEffect)((() => {
        const ui = ii.current.closest(".BottomMiddleElements");
        return ui.classList.toggle("TouchInventoryOpen", Ui), () => {
          ui.classList.remove("TouchInventoryOpen")
        }
      }), [ii, Ui])
    }
  },
  7920: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      MAX_LINES: () => vi,
      TICK_MS: () => Ii,
      startHudPlaceDebug: () => Zi
    });
    var ei = Ui(22),
      Ri = Ui(4681),
      Wi = Ui(7922),
      mi = Ui(7969),
      li = Ui(7977),
      Gi = Ui(1653);
    const Ii = 500,
      vi = 200,
      Si = 3;

    function Pi(ii) {
      const ui = ii.createElement("div");
      ui.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", ii.body.appendChild(ui);
      const Ui = ui.getBoundingClientRect().width;
      return ui.remove(), Ui
    }

    function Di(ii) {
      const ui = ii.defaultView;
      if (null === ui) return null;
      const Ui = ei.c.get("deathScreenShown"),
        Gi = (0, li.i)(ii),
        Ii = function(ii, ui) {
          const Ui = new Map;
          for (const Ri of ii.querySelectorAll(`${Wi.c}, .TouchInventoryKey`)) {
            const {
              left: ii,
              top: Wi,
              width: mi,
              height: li
            } = Ri.getBoundingClientRect(), Gi = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(Ri.className);
            var ei;
            mi > 0 && null !== Gi && "hidden" !== ui.getComputedStyle(Ri).visibility && Ui.set(null !== (ei = Gi[1]) && void 0 !== ei ? ei : Gi[2], [Math.round(ii + mi / 2), Math.round(Wi + li / 2), Math.round(mi)])
          }
          return Ui
        }(ii, ui);
      if (Ui ? null === Gi && 0 === Ii.size : 0 === Ii.size || null !== ii.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: vi,
        innerHeight: Si
      } = ui;
      return {
        inputs: `win=${vi}x${Si} notch=${(0,Ri.P)(ei.c.get("notchSize"),vi,Si).map((ii=>Math.round(ii))).join(",")} place=${null!==Gi&&void 0!==Gi?Gi:"none"} fits=${(0,mi.i)(ii)} spare=${(0,mi.f)(ii,mi.c).toFixed(1)} unit=${Pi(ii).toFixed(1)} dead=${Ui?"yes":"no"}`,
        keys: Ii
      }
    }

    function Zi() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        ui = null;
      const Ui = new Map;
      let ei = 0;
      const Ri = setInterval((() => {
        const Wi = Di(ii);
        if (null === Wi) return;
        const mi = [...Wi.keys],
          li = mi.some((ii => {
            let [ui, ei] = ii;
            return function(ii, ui) {
              return void 0 === ii || ui.some(((ui, Ui) => Math.abs(ui - ii[Ui]) >= Si))
            }(Ui.get(ui), ei)
          }));
        if (Wi.inputs === ui && !li) return;
        ui = Wi.inputs;
        for (const [ii, ui] of mi) Ui.set(ii, ui);
        const Ii = mi.map((ii => {
          let [ui, Ui] = ii;
          return `${ui}:${Ui.join(",")}`
        }));
        ei++, (0, Gi.m)("hudplace", `${Wi.inputs} keys=${Ii.join(" ")||"none"}${ei===vi?" (last line this page)":""}`), ei === vi && clearInterval(Ri)
      }), Ii);
      return () => {
        clearInterval(Ri)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);