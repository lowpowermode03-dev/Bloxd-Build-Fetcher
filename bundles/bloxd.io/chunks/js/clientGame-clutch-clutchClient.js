export const id = 16;
export const ids = [16];
export const modules = {
  66210: (CC, FC, zC) => {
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
          gC && "Mesh" === IC.getEntityType(gC) && "Quartermaster" === IC.getEntityName(gC) && IC.openShop(CC, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);