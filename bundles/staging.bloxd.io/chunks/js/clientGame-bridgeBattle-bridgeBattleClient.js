export const id = 11;
export const ids = [11];
export const modules = {
  66112: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => IC
    });
    const IC = function(CC, FC, zC) {
      let IC;
      return {
        onCreate: CC => {
          IC = CC
        },
        onPlayerAltAction: (CC, FC, zC, wC, cC, gC) => {
          gC && "Mesh" === IC.getEntityType(gC) && ("Permanent Upgrades" === IC.getEntityName(gC) ? IC.openShop(CC, !1, "Upgrades") : "Items" === IC.getEntityName(gC) ? IC.openShop(CC, !1, "Items") : "Prestige" === IC.getEntityName(gC) && IC.openShop(CC, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);