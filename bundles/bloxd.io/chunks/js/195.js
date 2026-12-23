export const id = 195;
export const ids = [195];
export const modules = {
  10316: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => jV
    });
    var kV = FV(1988),
      iV = FV(76),
      lV = FV(130),
      fV = FV(2054),
      KV = FV(790),
      yV = FV(481),
      IV = FV(2517);
    const dV = new URL(KV.m[yV.b.PRODUCTION]),
      XV = dV.origin,
      MV = [IV.e, ...[dV.hostname, ...yV.D].flatMap((VV => "bloxd.dev" === VV ? [VV] : [VV, `www.${VV}`]))].map((VV => `https://${VV}`));
    var LV = FV(1444);

    function jV() {
      const VV = (0, fV.r)();
      return (0, iV.useEffect)((() => {
        const GV = lV.currentUrl.getSearchParam("code");
        lV.currentUrl.removeSearchParam("code"), null === GV && (console.error("No authorization code found in the URL"), window.close());
        const FV = {
          type: `oauth_authentication_${VV.providerName}`,
          code: GV
        };
        for (const VV of (iV = window.location.origin) === XV ? MV : [iV]) {
          var kV;
          null === (kV = window.opener) || void 0 === kV || kV.postMessage(FV, VV)
        }
        var iV;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, LV.jsx)("div", {
        className: "AuthCallback",
        children: (0, LV.jsx)(kV.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);