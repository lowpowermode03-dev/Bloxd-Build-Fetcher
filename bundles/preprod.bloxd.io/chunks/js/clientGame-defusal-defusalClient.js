export const id = 19;
export const ids = [19];
export const modules = {
  65737: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Qk
    });
    const Qk = function(kk, mk, Gk) {
      let Qk;
      return {
        onCreate: kk => {
          Qk = kk
        },
        onPlayerAltAction: (kk, mk, Gk, hk, ck, xk) => {
          xk && "Mesh" === Qk.getEntityType(xk) && Qk.openShop(kk, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);