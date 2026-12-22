export const id = 194;
export const ids = [194];
export const modules = {
  10286: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => ek
    });
    var Qk = Gk(1922),
      hk = Gk(68),
      ck = Gk(119),
      xk = Gk(1991),
      Hk = Gk(436),
      Jk = Gk(439),
      dk = Gk(2418);
    const Zk = new URL(Hk.m[Jk.b.PRODUCTION]),
      jk = Zk.origin,
      Mk = [dk.b, ...[Zk.hostname, ...Jk.C].flatMap((kk => "bloxd.dev" === kk ? [kk] : [kk, `www.${kk}`]))].map((kk => `https://${kk}`));
    var nk = Gk(1322);

    function ek() {
      const kk = (0, xk.v)();
      return (0, hk.useEffect)((() => {
        const mk = ck.currentUrl.getSearchParam("code");
        ck.currentUrl.removeSearchParam("code"), null === mk && (console.error("No authorization code found in the URL"), window.close());
        const Gk = {
          type: `oauth_authentication_${kk.providerName}`,
          code: mk
        };
        for (const kk of (hk = window.location.origin) === jk ? Mk : [hk]) {
          var Qk;
          null === (Qk = window.opener) || void 0 === Qk || Qk.postMessage(Gk, kk)
        }
        var hk;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, nk.jsx)("div", {
        className: "AuthCallback",
        children: (0, nk.jsx)(Qk.b, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);