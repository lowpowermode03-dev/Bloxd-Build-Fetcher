export const id = 32;
export const ids = [32];
export const modules = {
  66661: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => xh
    });
    const xh = function() {
      let hh;
      return {
        onCreate: bh => {
          hh = bh
        },
        onPlayerAltAction: (bh, Bh, xh, Vh, kh, Oh) => {
          if (!Oh || "Mesh" !== hh.getEntityType(Oh)) return;
          const vh = hh.getEntityName(Oh);
          "Perks" === vh ? hh.openShop(bh, !1, "Perks") : "Returning Bonus" === vh && hh.openShop(bh, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);