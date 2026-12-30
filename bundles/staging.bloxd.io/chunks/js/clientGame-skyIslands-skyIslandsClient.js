export const id = 32;
export const ids = [32];
export const modules = {
  66418: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => am
    });
    const am = function() {
      let mm;
      return {
        onCreate: xm => {
          mm = xm
        },
        onPlayerAltAction: (xm, Qm, am, Xm, Om, nm) => {
          if (!nm || "Mesh" !== mm.getEntityType(nm)) return;
          const gm = mm.getEntityName(nm);
          "Perks" === gm ? mm.openShop(xm, !1, "Perks") : "Returning Bonus" === gm && mm.openShop(xm, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);