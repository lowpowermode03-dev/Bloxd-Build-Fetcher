export const id = 16;
export const ids = [16];
export const modules = {
  65592: (kk, mk, Gk) => {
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
          xk && "Mesh" === Qk.getEntityType(xk) && "Quartermaster" === Qk.getEntityName(xk) && Qk.openShop(kk, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);