export const id = 351;
export const ids = [351];
export const modules = {
  44568: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      blankPhotoCode: () => yV,
      reportBlankPhoto: () => IV
    });
    var kV = FV(2461),
      iV = FV(1695),
      lV = FV(116),
      fV = FV(997),
      KV = FV(6889);

    function yV(VV, GV, FV, kV, iV) {
      return `${VV}-${GV}-${null===FV?"noloss":FV>=kV?"loss_photo":`loss_${(0,KV.j)(kV-FV)}`}-${iV}`
    }

    function IV(VV, GV, FV, KV) {
      var IV, dV;
      const XV = (0, lV.getOperatingSystem)(),
        MV = "ios" === XV ? `ios_${(0,fV.e)()}` : XV,
        LV = yV(null !== (IV = null === (dV = (0, iV.jb)().gameRender()) || void 0 === dV ? void 0 : dV.renderer) && void 0 !== IV ? IV : "unknown", MV, KV, FV, GV);
      (0, kV.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${VV} times on ${(0,lV.getBrowserName)()}, then ${GV}`), LV)
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);