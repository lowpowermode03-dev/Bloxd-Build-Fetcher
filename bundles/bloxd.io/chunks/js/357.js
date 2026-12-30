export const id = 357;
export const ids = [357];
export const modules = {
  45405: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      blankPhotoCode: () => nD,
      reportBlankPhoto: () => sD
    });
    var cD = aD(2536),
      mD = aD(1656),
      kD = aD(104),
      TD = aD(938),
      vD = aD(7602);

    function nD(DD, ED, aD, cD, mD) {
      return `${DD}-${ED}-${null===aD?"noloss":aD>=cD?"loss_photo":`loss_${(0,vD.d)(cD-aD)}`}-${mD}`
    }

    function sD(DD, ED, aD, vD) {
      var sD, ID;
      const uD = (0, kD.getOperatingSystem)(),
        yD = "ios" === uD ? `ios_${(0,TD.d)()}` : uD,
        SD = nD(null !== (sD = null === (ID = (0, mD.zb)().gameRender()) || void 0 === ID ? void 0 : ID.renderer) && void 0 !== sD ? sD : "unknown", yD, vD, aD, ED);
      (0, cD.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${DD} times on ${(0,kD.getBrowserName)()}, then ${ED}`), SD)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);