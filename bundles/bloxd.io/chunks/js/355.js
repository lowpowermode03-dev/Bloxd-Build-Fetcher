export const id = 355;
export const ids = [355];
export const modules = {
  45050: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      blankPhotoCode: () => rK,
      reportBlankPhoto: () => QK
    });
    var pK = iK(2512),
      aK = iK(1616),
      AK = iK(96),
      XK = iK(923),
      VK = iK(7557);

    function rK(KK, wK, iK, pK, aK) {
      return `${KK}-${wK}-${null===iK?"noloss":iK>=pK?"loss_photo":`loss_${(0,VK.g)(pK-iK)}`}-${aK}`
    }

    function QK(KK, wK, iK, VK) {
      var QK, WK;
      const UK = (0, AK.getOperatingSystem)(),
        vK = "ios" === UK ? `ios_${(0,XK.e)()}` : UK,
        sK = rK(null !== (QK = null === (WK = (0, aK.sb)().gameRender()) || void 0 === WK ? void 0 : WK.renderer) && void 0 !== QK ? QK : "unknown", vK, VK, iK, wK);
      (0, pK.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${KK} times on ${(0,AK.getBrowserName)()}, then ${wK}`), sK)
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);