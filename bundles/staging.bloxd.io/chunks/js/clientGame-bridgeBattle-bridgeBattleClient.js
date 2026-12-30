export const id = 11;
export const ids = [11];
export const modules = {
  66196: (KK, wK, iK) => {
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
          XK && "Mesh" === pK.getEntityType(XK) && ("Permanent Upgrades" === pK.getEntityName(XK) ? pK.openShop(KK, !1, "Upgrades") : "Items" === pK.getEntityName(XK) ? pK.openShop(KK, !1, "Items") : "Prestige" === pK.getEntityName(XK) && pK.openShop(KK, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);