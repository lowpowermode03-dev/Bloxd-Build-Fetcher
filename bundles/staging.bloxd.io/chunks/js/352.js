export const id = 352;
export const ids = [352];
export const modules = {
  44655: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      blankPhotoCode: () => uF,
      reportBlankPhoto: () => HF
    });
    var EF = yF(2426),
      VF = yF(1609),
      UF = yF(104),
      ZF = yF(922),
      pF = yF(6838);

    function uF(FF, LF, yF, EF, VF) {
      return `${FF}-${LF}-${null===yF?"noloss":yF>=EF?"loss_photo":`loss_${(0,pF.h)(EF-yF)}`}-${VF}`
    }

    function HF(FF, LF, yF, pF) {
      var HF, NF;
      const rF = (0, UF.getOperatingSystem)(),
        AF = "ios" === rF ? `ios_${(0,ZF.b)()}` : rF,
        CF = uF(null !== (HF = null === (NF = (0, VF.kb)().gameRender()) || void 0 === NF ? void 0 : NF.renderer) && void 0 !== HF ? HF : "unknown", AF, pF, yF, LF);
      (0, EF.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${FF} times on ${(0,UF.getBrowserName)()}, then ${LF}`), CF)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);