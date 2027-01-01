export const id = 29;
export const ids = [29];
export const modules = {
  66593: (CC, FC, zC) => {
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
          null !== gC && "Mesh" === IC.getEntityType(gC) && "Weaponmaster" === IC.getEntityName(gC) && IC.openShop(CC, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);