export const id = 16;
export const ids = [16];
export const modules = {
  66259: (ZZ, fZ, QZ) => {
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
          pZ && "Mesh" === aZ.getEntityType(pZ) && "Quartermaster" === aZ.getEntityName(pZ) && aZ.openShop(ZZ, !1, "Armoury")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);