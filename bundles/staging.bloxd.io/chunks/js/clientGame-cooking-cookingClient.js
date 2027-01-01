export const id = 18;
export const ids = [18];
export const modules = {
  66347: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => wC
    });
    const IC = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      wC = function(CC, FC, zC) {
        let wC;
        return {
          onCreate: CC => {
            wC = CC
          },
          onPlayerAltAction: (CC, FC, zC, cC, gC, yC) => {
            IC.some((CC => CC[0] === FC && CC[2] === cC)) && wC.openShop(CC, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);