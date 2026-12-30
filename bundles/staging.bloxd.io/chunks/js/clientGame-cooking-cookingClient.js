export const id = 18;
export const ids = [18];
export const modules = {
  66592: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => mD
    });
    const cD = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      mD = function(DD, ED, aD) {
        let mD;
        return {
          onCreate: DD => {
            mD = DD
          },
          onPlayerAltAction: (DD, ED, aD, kD, TD, vD) => {
            cD.some((DD => DD[0] === ED && DD[2] === kD)) && mD.openShop(DD, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);