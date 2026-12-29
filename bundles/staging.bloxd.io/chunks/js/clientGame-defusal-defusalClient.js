export const id = 19;
export const ids = [19];
export const modules = {
  66391: (hh, bh, Bh) => {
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
          Oh && "Mesh" === xh.getEntityType(Oh) && xh.openShop(hh, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);