export const id = 16;
export const ids = [16];
export const modules = {
  65854: (ww, dw, xw) => {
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
          vw && "Mesh" === sw.getEntityType(vw) && "Quartermaster" === sw.getEntityName(vw) && sw.openShop(ww, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);