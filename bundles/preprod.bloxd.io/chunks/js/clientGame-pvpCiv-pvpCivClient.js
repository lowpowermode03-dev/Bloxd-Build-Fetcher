export const id = 29;
export const ids = [29];
export const modules = {
  66680: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => aZ
    });
    const aZ = function(ZZ, fZ, QZ) {
      let aZ;
      return {
        onCreate: ZZ => {
          aZ = ZZ
        },
        onPlayerAltAction: (ZZ, fZ, QZ, sZ, GZ, pZ) => {
          null !== pZ && "Mesh" === aZ.getEntityType(pZ) && "Weaponmaster" === aZ.getEntityName(pZ) && aZ.openShop(ZZ, !1, "PvpCivWeapon")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);