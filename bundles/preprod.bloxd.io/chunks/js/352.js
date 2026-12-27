export const id = 352;
export const ids = [352];
export const modules = {
  45128: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      blankPhotoCode: () => rZ,
      reportBlankPhoto: () => NZ
    });
    var aZ = QZ(2379),
      sZ = QZ(1614),
      GZ = QZ(116),
      pZ = QZ(977),
      yZ = QZ(7320);

    function rZ(ZZ, fZ, QZ, aZ, sZ) {
      return `${ZZ}-${fZ}-${null===QZ?"noloss":QZ>=aZ?"loss_photo":`loss_${(0,yZ.g)(aZ-QZ)}`}-${sZ}`
    }

    function NZ(ZZ, fZ, QZ, yZ) {
      var NZ, gZ;
      const IZ = (0, GZ.getOperatingSystem)(),
        CZ = "ios" === IZ ? `ios_${(0,pZ.e)()}` : IZ,
        KZ = rZ(null !== (NZ = null === (gZ = (0, sZ.ub)().gameRender()) || void 0 === gZ ? void 0 : gZ.renderer) && void 0 !== NZ ? NZ : "unknown", CZ, yZ, QZ, fZ);
      (0, aZ.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ZZ} times on ${(0,GZ.getBrowserName)()}, then ${fZ}`), KZ)
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);