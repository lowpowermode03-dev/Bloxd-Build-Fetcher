export const id = 359;
export const ids = [359];
export const modules = {
  45575: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      blankPhotoCode: () => sU,
      reportBlankPhoto: () => hU
    });
    var EU = aU(2526),
      cU = aU(1715),
      XU = aU(106),
      dU = aU(1002),
      HU = aU(7674);

    function sU(UU, pU, aU, EU, cU) {
      return `${UU}-${pU}-${null===aU?"noloss":aU>=EU?"loss_photo":`loss_${(0,HU.d)(EU-aU)}`}-${cU}`
    }

    function hU(UU, pU, aU, HU) {
      var hU, DU;
      const vU = (0, XU.getOperatingSystem)(),
        AU = "ios" === vU ? `ios_${(0,dU.b)()}` : vU,
        nU = sU(null !== (hU = null === (DU = (0, cU.Bb)().gameRender()) || void 0 === DU ? void 0 : DU.renderer) && void 0 !== hU ? hU : "unknown", AU, HU, aU, pU);
      (0, EU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,XU.getBrowserName)()}, then ${pU}`), nU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);