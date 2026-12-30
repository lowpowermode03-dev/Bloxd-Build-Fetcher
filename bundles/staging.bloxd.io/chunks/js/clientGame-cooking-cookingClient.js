export const id = 18;
export const ids = [18];
export const modules = {
  66169: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => Xm
    });
    const am = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      Xm = function(mm, xm, Qm) {
        let Xm;
        return {
          onCreate: mm => {
            Xm = mm
          },
          onPlayerAltAction: (mm, xm, Qm, Om, nm, gm) => {
            am.some((mm => mm[0] === xm && mm[2] === Om)) && Xm.openShop(mm, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);