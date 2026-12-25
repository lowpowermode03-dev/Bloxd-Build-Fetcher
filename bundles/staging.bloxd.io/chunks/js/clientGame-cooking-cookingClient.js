export const id = 18;
export const ids = [18];
export const modules = {
  65561: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => St
    });
    const kt = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      St = function(tt, rt, Bt) {
        let St;
        return {
          onCreate: tt => {
            St = tt
          },
          onPlayerAltAction: (tt, rt, Bt, Nt, gt, Lt) => {
            kt.some((tt => tt[0] === rt && tt[2] === Nt)) && St.openShop(tt, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);