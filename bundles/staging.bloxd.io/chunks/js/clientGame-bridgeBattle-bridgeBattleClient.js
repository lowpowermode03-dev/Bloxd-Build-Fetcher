export const id = 11;
export const ids = [11];
export const modules = {
  65766: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => sw
    });
    const sw = function(ww, dw, xw) {
      let sw;
      return {
        onCreate: ww => {
          sw = ww
        },
        onPlayerAltAction: (ww, dw, xw, Kw, ow, vw) => {
          vw && "Mesh" === sw.getEntityType(vw) && ("Permanent Upgrades" === sw.getEntityName(vw) ? sw.openShop(ww, !1, "Upgrades") : "Items" === sw.getEntityName(vw) ? sw.openShop(ww, !1, "Items") : "Prestige" === sw.getEntityName(vw) && sw.openShop(ww, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);