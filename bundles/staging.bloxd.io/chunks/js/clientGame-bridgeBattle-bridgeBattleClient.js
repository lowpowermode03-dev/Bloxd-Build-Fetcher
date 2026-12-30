export const id = 11;
export const ids = [11];
export const modules = {
  66370: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => cD
    });
    const cD = function(DD, ED, aD) {
      let cD;
      return {
        onCreate: DD => {
          cD = DD
        },
        onPlayerAltAction: (DD, ED, aD, mD, kD, TD) => {
          TD && "Mesh" === cD.getEntityType(TD) && ("Permanent Upgrades" === cD.getEntityName(TD) ? cD.openShop(DD, !1, "Upgrades") : "Items" === cD.getEntityName(TD) ? cD.openShop(DD, !1, "Items") : "Prestige" === cD.getEntityName(TD) && cD.openShop(DD, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);