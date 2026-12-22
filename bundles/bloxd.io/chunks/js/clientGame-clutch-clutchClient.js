export const id = 16;
export const ids = [16];
export const modules = {
  65644: (II, LI, eI) => {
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
          KI && "Mesh" === AI.getEntityType(KI) && "Quartermaster" === AI.getEntityName(KI) && AI.openShop(II, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);