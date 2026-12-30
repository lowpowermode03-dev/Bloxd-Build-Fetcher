export const id = 32;
export const ids = [32];
export const modules = {
  66866: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => cD
    });
    const cD = function() {
      let DD;
      return {
        onCreate: ED => {
          DD = ED
        },
        onPlayerAltAction: (ED, aD, cD, mD, kD, TD) => {
          if (!TD || "Mesh" !== DD.getEntityType(TD)) return;
          const vD = DD.getEntityName(TD);
          "Perks" === vD ? DD.openShop(ED, !1, "Perks") : "Returning Bonus" === vD && DD.openShop(ED, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);