export const id = 355;
export const ids = [355];
export const modules = {
  45108: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      blankPhotoCode: () => Ww,
      reportBlankPhoto: () => Sw
    });
    var sw = xw(2606),
      Kw = xw(1693),
      ow = xw(106),
      vw = xw(1019),
      Ow = xw(7494);

    function Ww(ww, dw, xw, sw, Kw) {
      return `${ww}-${dw}-${null===xw?"noloss":xw>=sw?"loss_photo":`loss_${(0,Ow.f)(sw-xw)}`}-${Kw}`
    }

    function Sw(ww, dw, xw, Ow) {
      var Sw, Cw;
      const Hw = (0, ow.getOperatingSystem)(),
        bw = "ios" === Hw ? `ios_${(0,vw.b)()}` : Hw,
        mw = Ww(null !== (Sw = null === (Cw = (0, Kw.Bb)().gameRender()) || void 0 === Cw ? void 0 : Cw.renderer) && void 0 !== Sw ? Sw : "unknown", bw, Ow, xw, dw);
      (0, sw.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ww} times on ${(0,ow.getBrowserName)()}, then ${dw}`), mw)
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);