export const id = 29;
export const ids = [29];
export const modules = {
  66838: (DD, ED, aD) => {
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
          null !== TD && "Mesh" === cD.getEntityType(TD) && "Weaponmaster" === cD.getEntityName(TD) && cD.openShop(DD, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);