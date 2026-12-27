export const id = 19;
export const ids = [19];
export const modules = {
  66425: (ZZ, fZ, QZ) => {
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
          pZ && "Mesh" === aZ.getEntityType(pZ) && aZ.openShop(ZZ, !0)
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);