export const id = 198;
export const ids = [198];
export const modules = {
  11273: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => GC
    });
    var IC = zC(2009),
      wC = zC(81),
      cC = zC(125),
      gC = zC(2081),
      yC = zC(2613),
      kC = zC(1449);

    function GC() {
      const CC = (0, gC.C)();
      return (0, wC.useEffect)((() => {
        const FC = cC.currentUrl.getSearchParam("code");
        cC.currentUrl.removeSearchParam("code"), null === FC && (console.error("No authorization code found in the URL"), window.close());
        const zC = {
          type: `oauth_authentication_${CC.providerName}`,
          code: FC
        };
        for (const CC of (0, yC.g)(window.location.origin)) {
          var IC;
          null === (IC = window.opener) || void 0 === IC || IC.postMessage(zC, CC)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [CC.providerName]), (0, kC.jsx)("div", {
        className: "AuthCallback",
        children: (0, kC.jsx)(IC.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);