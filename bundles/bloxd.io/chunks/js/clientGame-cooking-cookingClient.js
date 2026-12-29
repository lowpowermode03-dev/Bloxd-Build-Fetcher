export const id = 18;
export const ids = [18];
export const modules = {
  66389: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Vh
    });
    const xh = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Vh = function(hh, bh, Bh) {
        let Vh;
        return {
          onCreate: hh => {
            Vh = hh
          },
          onPlayerAltAction: (hh, bh, Bh, kh, Oh, vh) => {
            xh.some((hh => hh[0] === bh && hh[2] === kh)) && Vh.openShop(hh, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);