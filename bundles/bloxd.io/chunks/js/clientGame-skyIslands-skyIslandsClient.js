export const id = 32;
export const ids = [32];
export const modules = {
  66076: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => AI
    });
    const AI = function() {
      let II;
      return {
        onCreate: LI => {
          II = LI
        },
        onPlayerAltAction: (LI, eI, AI, XI, aI, KI) => {
          if (!KI || "Mesh" !== II.getEntityType(KI)) return;
          const SI = II.getEntityName(KI);
          "Perks" === SI ? II.openShop(LI, !1, "Perks") : "Returning Bonus" === SI && II.openShop(LI, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);