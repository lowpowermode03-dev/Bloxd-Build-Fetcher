export const id = 11;
export const ids = [11];
export const modules = {
  65548: (II, LI, eI) => {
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
          KI && "Mesh" === AI.getEntityType(KI) && ("Permanent Upgrades" === AI.getEntityName(KI) ? AI.openShop(II, !1, "Upgrades") : "Items" === AI.getEntityName(KI) ? AI.openShop(II, !1, "Items") : "Prestige" === AI.getEntityName(KI) && AI.openShop(II, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);