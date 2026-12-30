export const id = 19;
export const ids = [19];
export const modules = {
  66423: (KK, wK, iK) => {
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
          XK && "Mesh" === pK.getEntityType(XK) && pK.openShop(KK, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);