export const id = 18;
export const ids = [18];
export const modules = {
  66418: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => aK
    });
    const pK = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      aK = function(KK, wK, iK) {
        let aK;
        return {
          onCreate: KK => {
            aK = KK
          },
          onPlayerAltAction: (KK, wK, iK, AK, XK, VK) => {
            pK.some((KK => KK[0] === wK && KK[2] === AK)) && aK.openShop(KK, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);