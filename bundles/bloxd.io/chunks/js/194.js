export const id = 194;
export const ids = [194];
export const modules = {
  10227: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => JF
    });
    var EF = yF(1945),
      VF = yF(70),
      UF = yF(113),
      ZF = yF(2014),
      pF = yF(427),
      uF = yF(430),
      HF = yF(2484);
    const NF = new URL(pF.j[uF.d.PRODUCTION]),
      rF = NF.origin,
      AF = [HF.c, ...[NF.hostname, ...uF.E].flatMap((FF => "bloxd.dev" === FF ? [FF] : [FF, `www.${FF}`]))].map((FF => `https://${FF}`));
    var CF = yF(1343);

    function JF() {
      const FF = (0, ZF.s)();
      return (0, VF.useEffect)((() => {
        const LF = UF.currentUrl.getSearchParam("code");
        UF.currentUrl.removeSearchParam("code"), null === LF && (console.error("No authorization code found in the URL"), window.close());
        const yF = {
          type: `oauth_authentication_${FF.providerName}`,
          code: LF
        };
        for (const FF of (VF = window.location.origin) === rF ? AF : [VF]) {
          var EF;
          null === (EF = window.opener) || void 0 === EF || EF.postMessage(yF, FF)
        }
        var VF;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, CF.jsx)("div", {
        className: "AuthCallback",
        children: (0, CF.jsx)(EF.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);