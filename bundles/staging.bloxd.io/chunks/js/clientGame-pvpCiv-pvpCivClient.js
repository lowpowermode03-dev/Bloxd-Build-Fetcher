export const id = 29;
export const ids = [29];
export const modules = {
  66631: (hh, bh, Bh) => {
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
          null !== Oh && "Mesh" === xh.getEntityType(Oh) && "Weaponmaster" === xh.getEntityName(Oh) && xh.openShop(hh, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);