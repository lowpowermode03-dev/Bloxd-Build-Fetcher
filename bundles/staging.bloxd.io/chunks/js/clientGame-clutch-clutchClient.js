export const id = 16;
export const ids = [16];
export const modules = {
  66460: (DD, ED, aD) => {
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
          TD && "Mesh" === cD.getEntityType(TD) && "Quartermaster" === cD.getEntityName(TD) && cD.openShop(DD, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);