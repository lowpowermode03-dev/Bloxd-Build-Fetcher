export const id = 32;
export const ids = [32];
export const modules = {
  66703: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => pK
    });
    const pK = function() {
      let KK;
      return {
        onCreate: wK => {
          KK = wK
        },
        onPlayerAltAction: (wK, iK, pK, aK, AK, XK) => {
          if (!XK || "Mesh" !== KK.getEntityType(XK)) return;
          const VK = KK.getEntityName(XK);
          "Perks" === VK ? KK.openShop(wK, !1, "Perks") : "Returning Bonus" === VK && KK.openShop(wK, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);