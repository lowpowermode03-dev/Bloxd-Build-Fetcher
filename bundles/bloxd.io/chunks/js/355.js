export const id = 355;
export const ids = [355];
export const modules = {
  45389: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      blankPhotoCode: () => Pm,
      reportBlankPhoto: () => Lm
    });
    var dm = Um(2483),
      xm = Um(1603),
      Am = Um(92),
      Dm = Um(945),
      Bm = Um(7503);

    function Pm(mm, Hm, Um, dm, xm) {
      return `${mm}-${Hm}-${null===Um?"noloss":Um>=dm?"loss_photo":`loss_${(0,Bm.j)(dm-Um)}`}-${xm}`
    }

    function Lm(mm, Hm, Um, Bm) {
      var Lm, Fm;
      const hm = (0, Am.getOperatingSystem)(),
        bm = "ios" === hm ? `ios_${(0,Dm.b)()}` : hm,
        am = Pm(null !== (Lm = null === (Fm = (0, xm.vb)().gameRender()) || void 0 === Fm ? void 0 : Fm.renderer) && void 0 !== Lm ? Lm : "unknown", bm, Bm, Um, Hm);
      (0, dm.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Am.getBrowserName)()}, then ${Hm}`), am)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);