export const id = 19;
export const ids = [19];
export const modules = {
  66351: (CC, FC, zC) => {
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
          gC && "Mesh" === IC.getEntityType(gC) && IC.openShop(CC, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);