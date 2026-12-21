export const id = 182;
export const ids = [182];
export const modules = {
  10040: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => ME
    });
    var uE = XE(2001),
      OE = XE(86),
      pE = XE(140),
      lE = XE(2059),
      UE = XE(449),
      DE = XE(452),
      qE = XE(2501);
    const CE = new URL(UE.m[DE.d.PRODUCTION]),
      IE = CE.origin,
      cE = [qE.d, ...[CE.hostname, ...DE.G].flatMap((EE => "bloxd.dev" === EE ? [EE] : [EE, `www.${EE}`]))].map((EE => `https://${EE}`));
    var LE = XE(1412);

    function ME() {
      const EE = (0, lE.E)();
      return (0, OE.useEffect)((() => {
        const mE = pE.currentUrl.getSearchParam("code");
        pE.currentUrl.removeSearchParam("code"), null === mE && (console.error("No authorization code found in the URL"), window.close());
        const XE = {
          type: `oauth_authentication_${EE.providerName}`,
          code: mE
        };
        for (const EE of (OE = window.location.origin) === IE ? cE : [OE]) {
          var uE;
          null === (uE = window.opener) || void 0 === uE || uE.postMessage(XE, EE)
        }
        var OE;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, LE.jsx)("div", {
        className: "AuthCallback",
        children: (0, LE.jsx)(uE.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);