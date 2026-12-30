export const id = 29;
export const ids = [29];
export const modules = {
  66670: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => pK
    });
    const pK = function(KK, wK, iK) {
      let pK;
      return {
        onCreate: KK => {
          pK = KK
        },
        onPlayerAltAction: (KK, wK, iK, aK, AK, XK) => {
          null !== XK && "Mesh" === pK.getEntityType(XK) && "Weaponmaster" === pK.getEntityName(XK) && pK.openShop(KK, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);