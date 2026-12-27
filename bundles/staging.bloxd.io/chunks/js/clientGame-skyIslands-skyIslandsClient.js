export const id = 32;
export const ids = [32];
export const modules = {
  66710: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => aZ
    });
    const aZ = function() {
      let ZZ;
      return {
        onCreate: fZ => {
          ZZ = fZ
        },
        onPlayerAltAction: (fZ, QZ, aZ, sZ, GZ, pZ) => {
          if (!pZ || "Mesh" !== ZZ.getEntityType(pZ)) return;
          const yZ = ZZ.getEntityName(pZ);
          "Perks" === yZ ? ZZ.openShop(fZ, !1, "Perks") : "Returning Bonus" === yZ && ZZ.openShop(fZ, !1, "Returning Player Bonus")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);