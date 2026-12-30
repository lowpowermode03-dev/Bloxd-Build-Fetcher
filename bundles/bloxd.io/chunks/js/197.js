export const id = 197;
export const ids = [197];
export const modules = {
  11007: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      default: () => sD
    });
    var cD = aD(2025),
      mD = aD(70),
      kD = aD(117),
      TD = aD(2092),
      vD = aD(2626),
      nD = aD(1435);

    function sD() {
      const DD = (0, TD.z)();
      return (0, mD.useEffect)((() => {
        const ED = kD.currentUrl.getSearchParam("code");
        kD.currentUrl.removeSearchParam("code"), null === ED && (console.error("No authorization code found in the URL"), window.close());
        const aD = {
          type: `oauth_authentication_${DD.providerName}`,
          code: ED
        };
        for (const DD of (0, vD.g)(window.location.origin)) {
          var cD;
          null === (cD = window.opener) || void 0 === cD || cD.postMessage(aD, DD)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [DD.providerName]), (0, nD.jsx)("div", {
        className: "AuthCallback",
        children: (0, nD.jsx)(cD.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);