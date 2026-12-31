export const id = 198;
export const ids = [198];
export const modules = {
  11134: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => hU
    });
    var EU = aU(2027),
      cU = aU(76),
      XU = aU(116),
      dU = aU(2082),
      HU = aU(2613),
      sU = aU(1455);

    function hU() {
      const UU = (0, dU.B)();
      return (0, cU.useEffect)((() => {
        const pU = XU.currentUrl.getSearchParam("code");
        XU.currentUrl.removeSearchParam("code"), null === pU && (console.error("No authorization code found in the URL"), window.close());
        const aU = {
          type: `oauth_authentication_${UU.providerName}`,
          code: pU
        };
        for (const UU of (0, HU.e)(window.location.origin)) {
          var EU;
          null === (EU = window.opener) || void 0 === EU || EU.postMessage(aU, UU)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [UU.providerName]), (0, sU.jsx)("div", {
        className: "AuthCallback",
        children: (0, sU.jsx)(EU.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);