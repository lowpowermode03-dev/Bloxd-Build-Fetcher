export const id = 352;
export const ids = [352];
export const modules = {
  44502: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      blankPhotoCode: () => fI,
      reportBlankPhoto: () => GI
    });
    var AI = eI(2337),
      XI = eI(1576),
      aI = eI(121),
      KI = eI(946),
      SI = eI(6705);

    function fI(II, LI, eI, AI, XI) {
      return `${II}-${LI}-${null===eI?"noloss":eI>=AI?"loss_photo":`loss_${(0,SI.f)(AI-eI)}`}-${XI}`
    }

    function GI(II, LI, eI, SI) {
      var GI, uI;
      const yI = (0, aI.getOperatingSystem)(),
        TI = "ios" === yI ? `ios_${(0,KI.e)()}` : yI,
        HI = fI(null !== (GI = null === (uI = (0, XI.lb)().gameRender()) || void 0 === uI ? void 0 : uI.renderer) && void 0 !== GI ? GI : "unknown", TI, SI, eI, LI);
      (0, AI.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${II} times on ${(0,aI.getBrowserName)()}, then ${LI}`), HI)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);