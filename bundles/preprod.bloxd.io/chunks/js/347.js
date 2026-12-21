export const id = 347;
export const ids = [347];
export const modules = {
  44107: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      blankPhotoCode: () => DE,
      reportBlankPhoto: () => qE
    });
    var uE = XE(2433),
      OE = XE(1661),
      pE = XE(129),
      lE = XE(992),
      UE = XE(6894);

    function DE(EE, mE, XE, uE, OE) {
      return `${EE}-${mE}-${null===XE?"noloss":XE>=uE?"loss_photo":`loss_${(0,UE.h)(uE-XE)}`}-${OE}`
    }

    function qE(EE, mE, XE, UE) {
      var qE, CE;
      const IE = (0, pE.getOperatingSystem)(),
        cE = "ios" === IE ? `ios_${(0,lE.c)()}` : IE,
        LE = DE(null !== (qE = null === (CE = (0, OE.fb)().gameRender()) || void 0 === CE ? void 0 : CE.renderer) && void 0 !== qE ? qE : "unknown", cE, UE, XE, mE);
      (0, uE.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${EE} times on ${(0,pE.getBrowserName)()}, then ${mE}`), LE)
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);