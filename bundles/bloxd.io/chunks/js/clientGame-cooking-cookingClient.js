export const id = 18;
export const ids = [18];
export const modules = {
  65805: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => XI
    });
    const AI = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      XI = function(II, LI, eI) {
        let XI;
        return {
          onCreate: II => {
            XI = II
          },
          onPlayerAltAction: (II, LI, eI, aI, KI, SI) => {
            AI.some((II => II[0] === LI && II[2] === aI)) && XI.openShop(II, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);