export const id = 196;
export const ids = [196];
export const modules = {
  10922: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      default: () => Sw
    });
    var sw = xw(2059),
      Kw = xw(66),
      ow = xw(113),
      vw = xw(2138),
      Ow = xw(2689),
      Ww = xw(1446);

    function Sw() {
      const ww = (0, vw.C)();
      return (0, Kw.useEffect)((() => {
        const dw = ow.currentUrl.getSearchParam("code");
        ow.currentUrl.removeSearchParam("code"), null === dw && (console.error("No authorization code found in the URL"), window.close());
        const xw = {
          type: `oauth_authentication_${ww.providerName}`,
          code: dw
        };
        for (const ww of (0, Ow.g)(window.location.origin)) {
          var sw;
          null === (sw = window.opener) || void 0 === sw || sw.postMessage(xw, ww)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [ww.providerName]), (0, Ww.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ww.jsx)(sw.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);