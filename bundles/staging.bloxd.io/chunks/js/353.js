export const id = 353;
export const ids = [353];
export const modules = {
  44571: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      blankPhotoCode: () => Yt,
      reportBlankPhoto: () => Dt
    });
    var kt = Bt(2362),
      St = Bt(1590),
      Nt = Bt(112),
      gt = Bt(976),
      Lt = Bt(6983);

    function Yt(tt, rt, Bt, kt, St) {
      return `${tt}-${rt}-${null===Bt?"noloss":Bt>=kt?"loss_photo":`loss_${(0,Lt.j)(kt-Bt)}`}-${St}`
    }

    function Dt(tt, rt, Bt, Lt) {
      var Dt, dt;
      const xt = (0, Nt.getOperatingSystem)(),
        nt = "ios" === xt ? `ios_${(0,gt.b)()}` : xt,
        Ut = Yt(null !== (Dt = null === (dt = (0, St.rb)().gameRender()) || void 0 === dt ? void 0 : dt.renderer) && void 0 !== Dt ? Dt : "unknown", nt, Lt, Bt, rt);
      (0, kt.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${tt} times on ${(0,Nt.getBrowserName)()}, then ${rt}`), Ut)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);