export const id = 29;
export const ids = [29];
export const modules = {
  66051: (II, LI, eI) => {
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
          null !== KI && "Mesh" === AI.getEntityType(KI) && "Weaponmaster" === AI.getEntityName(KI) && AI.openShop(II, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);