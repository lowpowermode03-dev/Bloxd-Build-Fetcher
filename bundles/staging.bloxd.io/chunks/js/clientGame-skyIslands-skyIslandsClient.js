export const id = 32;
export const ids = [32];
export const modules = {
  66670: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => dm
    });
    const dm = function() {
      let mm;
      return {
        onCreate: Hm => {
          mm = Hm
        },
        onPlayerAltAction: (Hm, Um, dm, xm, Am, Dm) => {
          if (!Dm || "Mesh" !== mm.getEntityType(Dm)) return;
          const Bm = mm.getEntityName(Dm);
          "Perks" === Bm ? mm.openShop(Hm, !1, "Perks") : "Returning Bonus" === Bm && mm.openShop(Hm, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);