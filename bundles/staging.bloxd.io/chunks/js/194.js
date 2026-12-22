export const id = 194;
export const ids = [194];
export const modules = {
  10044: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => vI
    });
    var AI = eI(1864),
      XI = eI(73),
      aI = eI(131),
      KI = eI(1929),
      SI = eI(426),
      fI = eI(435),
      GI = eI(2383);
    const uI = new URL(SI.n[fI.b.PRODUCTION]),
      yI = uI.origin,
      TI = [GI.c, ...[uI.hostname, ...fI.H].flatMap((II => "bloxd.dev" === II ? [II] : [II, `www.${II}`]))].map((II => `https://${II}`));
    var HI = eI(1336);

    function vI() {
      const II = (0, KI.z)();
      return (0, XI.useEffect)((() => {
        const LI = aI.currentUrl.getSearchParam("code");
        aI.currentUrl.removeSearchParam("code"), null === LI && (console.error("No authorization code found in the URL"), window.close());
        const eI = {
          type: `oauth_authentication_${II.providerName}`,
          code: LI
        };
        for (const II of (XI = window.location.origin) === yI ? TI : [XI]) {
          var AI;
          null === (AI = window.opener) || void 0 === AI || AI.postMessage(eI, II)
        }
        var XI;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, HI.jsx)("div", {
        className: "AuthCallback",
        children: (0, HI.jsx)(AI.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);