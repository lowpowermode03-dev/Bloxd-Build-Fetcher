export const id = 19;
export const ids = [19];
export const modules = {
  66003: (ww, dw, xw) => {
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
          vw && "Mesh" === sw.getEntityType(vw) && sw.openShop(ww, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);