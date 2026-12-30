export const id = 357;
export const ids = [357];
export const modules = {
  44985: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      blankPhotoCode: () => Ym,
      reportBlankPhoto: () => cm
    });
    var am = Qm(2469),
      Xm = Qm(1588),
      Om = Qm(89),
      nm = Qm(950),
      gm = Qm(7530);

    function Ym(mm, xm, Qm, am, Xm) {
      return `${mm}-${xm}-${null===Qm?"noloss":Qm>=am?"loss_photo":`loss_${(0,gm.i)(am-Qm)}`}-${Xm}`
    }

    function cm(mm, xm, Qm, gm) {
      var cm, Km;
      const ym = (0, Om.getOperatingSystem)(),
        em = "ios" === ym ? `ios_${(0,nm.c)()}` : ym,
        Fm = Ym(null !== (cm = null === (Km = (0, Xm.vb)().gameRender()) || void 0 === Km ? void 0 : Km.renderer) && void 0 !== cm ? cm : "unknown", em, gm, Qm, xm);
      (0, am.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Om.getBrowserName)()}, then ${xm}`), Fm)
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);