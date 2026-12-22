export const id = 29;
export const ids = [29];
export const modules = {
  65966: (kk, mk, Gk) => {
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
          null !== xk && "Mesh" === Qk.getEntityType(xk) && "Weaponmaster" === Qk.getEntityName(xk) && Qk.openShop(kk, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);