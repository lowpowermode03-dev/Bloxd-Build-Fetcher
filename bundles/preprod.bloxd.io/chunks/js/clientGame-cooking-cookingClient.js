export const id = 18;
export const ids = [18];
export const modules = {
  65734: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => hk
    });
    const Qk = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      hk = function(kk, mk, Gk) {
        let hk;
        return {
          onCreate: kk => {
            hk = kk
          },
          onPlayerAltAction: (kk, mk, Gk, ck, xk, Hk) => {
            Qk.some((kk => kk[0] === mk && kk[2] === ck)) && hk.openShop(kk, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);