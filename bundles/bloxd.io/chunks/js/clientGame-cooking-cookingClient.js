export const id = 18;
export const ids = [18];
export const modules = {
  66426: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => xm
    });
    const dm = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      xm = function(mm, Hm, Um) {
        let xm;
        return {
          onCreate: mm => {
            xm = mm
          },
          onPlayerAltAction: (mm, Hm, Um, Am, Dm, Bm) => {
            dm.some((mm => mm[0] === Hm && mm[2] === Am)) && xm.openShop(mm, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);