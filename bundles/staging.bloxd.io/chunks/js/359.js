export const id = 359;
export const ids = [359];
export const modules = {
  45320: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      blankPhotoCode: () => kC,
      reportBlankPhoto: () => GC
    });
    var IC = zC(2511),
      wC = zC(1701),
      cC = zC(119),
      gC = zC(1037),
      yC = zC(7725);

    function kC(CC, FC, zC, IC, wC) {
      return `${CC}-${FC}-${null===zC?"noloss":zC>=IC?"loss_photo":`loss_${(0,yC.g)(IC-zC)}`}-${wC}`
    }

    function GC(CC, FC, zC, yC) {
      var GC, vC;
      const pC = (0, cC.getOperatingSystem)(),
        nC = "ios" === pC ? `ios_${(0,gC.c)()}` : pC,
        MC = kC(null !== (GC = null === (vC = (0, wC.xb)().gameRender()) || void 0 === vC ? void 0 : vC.renderer) && void 0 !== GC ? GC : "unknown", nC, yC, zC, FC);
      (0, IC.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${CC} times on ${(0,cC.getBrowserName)()}, then ${FC}`), MC)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);