export const id = 32;
export const ids = [32];
export const modules = {
  66252: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => sw
    });
    const sw = function() {
      let ww;
      return {
        onCreate: dw => {
          ww = dw
        },
        onPlayerAltAction: (dw, xw, sw, Kw, ow, vw) => {
          if (!vw || "Mesh" !== ww.getEntityType(vw)) return;
          const Ow = ww.getEntityName(vw);
          "Perks" === Ow ? ww.openShop(dw, !1, "Perks") : "Returning Bonus" === Ow && ww.openShop(dw, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);