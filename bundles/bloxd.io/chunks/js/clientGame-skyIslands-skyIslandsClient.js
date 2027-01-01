export const id = 32;
export const ids = [32];
export const modules = {
  66618: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => IC
    });
    const IC = function() {
      let CC;
      return {
        onCreate: FC => {
          CC = FC
        },
        onPlayerAltAction: (FC, zC, IC, wC, cC, gC) => {
          if (!gC || "Mesh" !== CC.getEntityType(gC)) return;
          const yC = CC.getEntityName(gC);
          "Perks" === yC ? CC.openShop(FC, !1, "Perks") : "Returning Bonus" === yC && CC.openShop(FC, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);