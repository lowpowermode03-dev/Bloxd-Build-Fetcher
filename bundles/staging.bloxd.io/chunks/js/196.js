export const id = 196;
export const ids = [196];
export const modules = {
  11002: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      default: () => Lm
    });
    var dm = Um(1957),
      xm = Um(50),
      Am = Um(106),
      Dm = Um(2008),
      Bm = Um(2565),
      Pm = Um(1361);

    function Lm() {
      const mm = (0, Dm.A)();
      return (0, xm.useEffect)((() => {
        const Hm = Am.currentUrl.getSearchParam("code");
        Am.currentUrl.removeSearchParam("code"), null === Hm && (console.error("No authorization code found in the URL"), window.close());
        const Um = {
          type: `oauth_authentication_${mm.providerName}`,
          code: Hm
        };
        for (const mm of (0, Bm.f)(window.location.origin)) {
          var dm;
          null === (dm = window.opener) || void 0 === dm || dm.postMessage(Um, mm)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [mm.providerName]), (0, Pm.jsx)("div", {
        className: "AuthCallback",
        children: (0, Pm.jsx)(dm.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);