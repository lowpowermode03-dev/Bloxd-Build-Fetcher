export const id = 11;
export const ids = [11];
export const modules = {
  66158: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => xh
    });
    const xh = function(hh, bh, Bh) {
      let xh;
      return {
        onCreate: hh => {
          xh = hh
        },
        onPlayerAltAction: (hh, bh, Bh, Vh, kh, Oh) => {
          Oh && "Mesh" === xh.getEntityType(Oh) && ("Permanent Upgrades" === xh.getEntityName(Oh) ? xh.openShop(hh, !1, "Upgrades") : "Items" === xh.getEntityName(Oh) ? xh.openShop(hh, !1, "Items") : "Prestige" === xh.getEntityName(Oh) && xh.openShop(hh, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);