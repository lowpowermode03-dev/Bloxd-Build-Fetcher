export const id = 11;
export const ids = [11];
export const modules = {
  66173: (ZZ, fZ, QZ) => {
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
          pZ && "Mesh" === aZ.getEntityType(pZ) && ("Permanent Upgrades" === aZ.getEntityName(pZ) ? aZ.openShop(ZZ, !1, "Upgrades") : "Items" === aZ.getEntityName(pZ) ? aZ.openShop(ZZ, !1, "Items") : "Prestige" === aZ.getEntityName(pZ) && aZ.openShop(ZZ, !1, "Prestige"))
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);