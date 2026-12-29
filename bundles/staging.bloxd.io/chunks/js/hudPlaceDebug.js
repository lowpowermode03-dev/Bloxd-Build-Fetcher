export const id = 47;
export const ids = [47];
export const modules = {
  8262: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      g: () => Rh,
      i: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(23),
      kh = Bh(6909),
      Oh = Bh(6915);

    function vh(hh, bh, Bh) {
      (0, xh.useLayoutEffect)((() => {
        const xh = document.documentElement.classList;
        return hh && (xh.add("TouchHotbar"), xh.toggle("TouchHotbarKeysAbove", "above" === bh), xh.toggle("TouchHotbarBagOnly", "bagOnly" === bh), xh.toggle("TouchHotbarHasBag", Bh)), (0, kh.j)(), Vh.i.OW(Oh.c), () => {
          xh.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, kh.j)(), (0, Oh.q)()
        }
      }), [hh, bh, Bh])
    }

    function Zh(hh) {
      const bh = hh.documentElement.classList;
      return bh.contains("TouchHotbar") ? bh.contains("TouchHotbarKeysAbove") ? "above" : bh.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Rh(hh, bh, Bh) {
      (0, xh.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", bh), Vh.i.OW(Oh.c), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [bh]), (0, xh.useLayoutEffect)((() => {
        const bh = hh.current.closest(".BottomMiddleElements");
        return bh.classList.toggle("TouchInventoryOpen", Bh), () => {
          bh.classList.remove("TouchInventoryOpen")
        }
      }), [hh, Bh])
    }
  },
  8191: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      MAX_LINES: () => nh,
      TICK_MS: () => Rh,
      startHudPlaceDebug: () => Hh
    });
    var xh = Bh(19),
      Vh = Bh(5002),
      kh = Bh(8199),
      Oh = Bh(8254),
      vh = Bh(8262),
      Zh = Bh(2275);
    const Rh = 500,
      nh = 200,
      oh = 3;

    function Wh(hh) {
      const bh = hh.createElement("div");
      bh.style.cssText = "position:fixed;top:0;left:0;height:0;width:var(--touch-key-unit);visibility:hidden;pointer-events:none", hh.body.appendChild(bh);
      const Bh = bh.getBoundingClientRect().width;
      return bh.remove(), Bh
    }

    function Th(hh) {
      const bh = hh.defaultView;
      if (null === bh) return null;
      const Bh = xh.d.get("deathScreenShown"),
        Zh = (0, vh.i)(hh),
        Rh = function(hh, bh) {
          const Bh = new Map;
          for (const Vh of hh.querySelectorAll(`${kh.b}, .TouchInventoryKey`)) {
            const {
              left: hh,
              top: kh,
              width: Oh,
              height: vh
            } = Vh.getBoundingClientRect(), Zh = /(?:TouchSlot(\w+)|(Shop|Bag)Key)/.exec(Vh.className);
            var xh;
            Oh > 0 && null !== Zh && "hidden" !== bh.getComputedStyle(Vh).visibility && Bh.set(null !== (xh = Zh[1]) && void 0 !== xh ? xh : Zh[2], [Math.round(hh + Oh / 2), Math.round(kh + vh / 2), Math.round(Oh)])
          }
          return Bh
        }(hh, bh);
      if (Bh ? null === Zh && 0 === Rh.size : 0 === Rh.size || null !== hh.querySelector(".TouchInventoryOpen")) return null;
      const {
        innerWidth: nh,
        innerHeight: oh
      } = bh;
      return {
        inputs: `win=${nh}x${oh} notch=${(0,Vh.X)(xh.d.get("notchSize"),nh,oh).map((hh=>Math.round(hh))).join(",")} place=${null!==Zh&&void 0!==Zh?Zh:"none"} fits=${(0,Oh.i)(hh)} spare=${(0,Oh.f)(hh,Oh.b).toFixed(1)} unit=${Wh(hh).toFixed(1)} dead=${Bh?"yes":"no"}`,
        keys: Rh
      }
    }

    function Hh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document,
        bh = null;
      const Bh = new Map;
      let xh = 0;
      const Vh = setInterval((() => {
        const kh = Th(hh);
        if (null === kh) return;
        const Oh = [...kh.keys],
          vh = Oh.some((hh => {
            let [bh, xh] = hh;
            return function(hh, bh) {
              return void 0 === hh || bh.some(((bh, Bh) => Math.abs(bh - hh[Bh]) >= oh))
            }(Bh.get(bh), xh)
          }));
        if (kh.inputs === bh && !vh) return;
        bh = kh.inputs;
        for (const [hh, bh] of Oh) Bh.set(hh, bh);
        const Rh = Oh.map((hh => {
          let [bh, Bh] = hh;
          return `${bh}:${Bh.join(",")}`
        }));
        xh++, (0, Zh.h)("hudplace", `${kh.inputs} keys=${Rh.join(" ")||"none"}${xh===nh?" (last line this page)":""}`), xh === nh && clearInterval(Vh)
      }), Rh);
      return () => {
        clearInterval(Vh)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);