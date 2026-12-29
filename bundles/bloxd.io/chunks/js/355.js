export const id = 355;
export const ids = [355];
export const modules = {
  45035: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      blankPhotoCode: () => Zh,
      reportBlankPhoto: () => Rh
    });
    var xh = Bh(2419),
      Vh = Bh(1594),
      kh = Bh(87),
      Oh = Bh(944),
      vh = Bh(7361);

    function Zh(hh, bh, Bh, xh, Vh) {
      return `${hh}-${bh}-${null===Bh?"noloss":Bh>=xh?"loss_photo":`loss_${(0,vh.g)(xh-Bh)}`}-${Vh}`
    }

    function Rh(hh, bh, Bh, vh) {
      var Rh, nh;
      const oh = (0, kh.getOperatingSystem)(),
        Wh = "ios" === oh ? `ios_${(0,Oh.e)()}` : oh,
        Th = Zh(null !== (Rh = null === (nh = (0, Vh.Jb)().gameRender()) || void 0 === nh ? void 0 : nh.renderer) && void 0 !== Rh ? Rh : "unknown", Wh, vh, Bh, bh);
      (0, xh.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${hh} times on ${(0,kh.getBrowserName)()}, then ${bh}`), Th)
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);