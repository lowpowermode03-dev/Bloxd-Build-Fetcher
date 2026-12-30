export const id = 29;
export const ids = [29];
export const modules = {
  66232: (ww, dw, xw) => {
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
          null !== vw && "Mesh" === sw.getEntityType(vw) && "Weaponmaster" === sw.getEntityName(vw) && sw.openShop(ww, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);