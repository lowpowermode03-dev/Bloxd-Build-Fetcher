export const id = 32;
export const ids = [32];
export const modules = {
  67316: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => EU
    });
    const EU = function() {
      let UU;
      return {
        onCreate: pU => {
          UU = pU
        },
        onPlayerAltAction: (pU, aU, EU, cU, XU, dU) => {
          if (!dU || "Mesh" !== UU.getEntityType(dU)) return;
          const HU = UU.getEntityName(dU);
          "Perks" === HU ? UU.openShop(pU, !1, "Perks") : "Returning Bonus" === HU && UU.openShop(pU, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);