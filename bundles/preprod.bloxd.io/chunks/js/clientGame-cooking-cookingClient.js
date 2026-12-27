export const id = 18;
export const ids = [18];
export const modules = {
  66417: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => sZ
    });
    const aZ = [
        [25, 8, 56],
        [25, 8, 54]
      ],
      sZ = function(ZZ, fZ, QZ) {
        let sZ;
        return {
          onCreate: ZZ => {
            sZ = ZZ
          },
          onPlayerAltAction: (ZZ, fZ, QZ, GZ, pZ, yZ) => {
            aZ.some((ZZ => ZZ[0] === fZ && ZZ[2] === GZ)) && sZ.openShop(ZZ, !1)
          }
        }
      }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);