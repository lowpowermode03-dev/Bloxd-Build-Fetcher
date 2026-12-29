export const id = 16;
export const ids = [16];
export const modules = {
  66249: (hh, bh, Bh) => {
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
          Oh && "Mesh" === xh.getEntityType(Oh) && "Quartermaster" === xh.getEntityName(Oh) && xh.openShop(hh, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);