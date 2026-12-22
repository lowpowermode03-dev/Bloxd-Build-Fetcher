export const id = 352;
export const ids = [352];
export const modules = {
  44558: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      blankPhotoCode: () => Jk,
      reportBlankPhoto: () => dk
    });
    var Qk = Gk(2349),
      hk = Gk(1553),
      ck = Gk(110),
      xk = Gk(952),
      Hk = Gk(6835);

    function Jk(kk, mk, Gk, Qk, hk) {
      return `${kk}-${mk}-${null===Gk?"noloss":Gk>=Qk?"loss_photo":`loss_${(0,Hk.j)(Qk-Gk)}`}-${hk}`
    }

    function dk(kk, mk, Gk, Hk) {
      var dk, Zk;
      const jk = (0, ck.getOperatingSystem)(),
        Mk = "ios" === jk ? `ios_${(0,xk.b)()}` : jk,
        nk = Jk(null !== (dk = null === (Zk = (0, hk.Z)().gameRender()) || void 0 === Zk ? void 0 : Zk.renderer) && void 0 !== dk ? dk : "unknown", Mk, Hk, Gk, mk);
      (0, Qk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,ck.getBrowserName)()}, then ${mk}`), nk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);