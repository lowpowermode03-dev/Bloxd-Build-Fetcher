export const id = 197;
export const ids = [197];
export const modules = {
  10991: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      default: () => cm
    });
    var am = Qm(1949),
      Xm = Qm(54),
      Om = Qm(102),
      nm = Qm(2014),
      gm = Qm(2564),
      Ym = Qm(1375);

    function cm() {
      const mm = (0, nm.C)();
      return (0, Xm.useEffect)((() => {
        const xm = Om.currentUrl.getSearchParam("code");
        Om.currentUrl.removeSearchParam("code"), null === xm && (console.error("No authorization code found in the URL"), window.close());
        const Qm = {
          type: `oauth_authentication_${mm.providerName}`,
          code: xm
        };
        for (const mm of (0, gm.f)(window.location.origin)) {
          var am;
          null === (am = window.opener) || void 0 === am || am.postMessage(Qm, mm)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [mm.providerName]), (0, Ym.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ym.jsx)(am.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);