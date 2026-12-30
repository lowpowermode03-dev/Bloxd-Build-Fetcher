export const id = 19;
export const ids = [19];
export const modules = {
  66600: (DD, ED, aD) => {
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
          TD && "Mesh" === cD.getEntityType(TD) && cD.openShop(DD, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);