export const id = 196;
export const ids = [196];
export const modules = {
  11136: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => QK
    });
    var pK = iK(1988),
      aK = iK(59),
      AK = iK(102),
      XK = iK(2037),
      VK = iK(2601),
      rK = iK(1368);

    function QK() {
      const KK = (0, XK.z)();
      return (0, aK.useEffect)((() => {
        const wK = AK.currentUrl.getSearchParam("code");
        AK.currentUrl.removeSearchParam("code"), null === wK && (console.error("No authorization code found in the URL"), window.close());
        const iK = {
          type: `oauth_authentication_${KK.providerName}`,
          code: wK
        };
        for (const KK of (0, VK.f)(window.location.origin)) {
          var pK;
          null === (pK = window.opener) || void 0 === pK || pK.postMessage(iK, KK)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [KK.providerName]), (0, rK.jsx)("div", {
        className: "AuthCallback",
        children: (0, rK.jsx)(pK.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);