export const id = 19;
export const ids = [19];
export const modules = {
  65808: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => AI
    });
    const AI = function(II, LI, eI) {
      let AI;
      return {
        onCreate: II => {
          AI = II
        },
        onPlayerAltAction: (II, LI, eI, XI, aI, KI) => {
          KI && "Mesh" === AI.getEntityType(KI) && AI.openShop(II, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);