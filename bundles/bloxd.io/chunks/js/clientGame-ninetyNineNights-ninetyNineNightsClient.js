export const id = 26;
export const ids = [26];
export const modules = {
  66575: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => sZ
    });
    var aZ = QZ(1364);
    const sZ = function(ZZ, fZ, QZ) {
      let sZ;
      return {
        onCreate: ZZ => {
          sZ = ZZ
        },
        onPlayerClick: (ZZ, fZ, QZ, GZ, pZ, yZ) => {
          fZ || "Workbench" !== sZ.getMetaInfo(yZ).rootName || aZ.f.toggleDialog("inventory", "Workbench")
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);