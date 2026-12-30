export const id = 16;
export const ids = [16];
export const modules = {
  66268: (KK, wK, iK) => {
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
          XK && "Mesh" === pK.getEntityType(XK) && "Quartermaster" === pK.getEntityName(XK) && pK.openShop(KK, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);