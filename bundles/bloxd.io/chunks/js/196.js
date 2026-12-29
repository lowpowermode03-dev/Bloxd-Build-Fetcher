export const id = 196;
export const ids = [196];
export const modules = {
  10807: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => Rh
    });
    var xh = Bh(1937),
      Vh = Bh(52),
      kh = Bh(93),
      Oh = Bh(1986),
      vh = Bh(2521),
      Zh = Bh(1364);

    function Rh() {
      const hh = (0, Oh.t)();
      return (0, Vh.useEffect)((() => {
        const bh = kh.currentUrl.getSearchParam("code");
        kh.currentUrl.removeSearchParam("code"), null === bh && (console.error("No authorization code found in the URL"), window.close());
        const Bh = {
          type: `oauth_authentication_${hh.providerName}`,
          code: bh
        };
        for (const hh of (0, vh.h)(window.location.origin)) {
          var xh;
          null === (xh = window.opener) || void 0 === xh || xh.postMessage(Bh, hh)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [hh.providerName]), (0, Zh.jsx)("div", {
        className: "AuthCallback",
        children: (0, Zh.jsx)(xh.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);