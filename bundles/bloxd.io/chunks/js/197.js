export const id = 197;
export const ids = [197];
export const modules = {
  10538: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Zi
    });
    var ei = Ui(1956),
      Ri = Ui(80),
      Wi = Ui(135),
      mi = Ui(2020),
      li = Ui(771),
      Gi = Ui(476),
      Ii = Ui(2456);
    const vi = new URL(li.o[Gi.b.PRODUCTION]),
      Si = vi.origin,
      Pi = [Ii.d, ...[vi.hostname, ...Gi.M].flatMap((ii => "bloxd.dev" === ii ? [ii] : [ii, `www.${ii}`]))].map((ii => `https://${ii}`));
    var Di = Ui(1366);

    function Zi() {
      const ii = (0, mi.C)();
      return (0, Ri.useEffect)((() => {
        const ui = Wi.currentUrl.getSearchParam("code");
        Wi.currentUrl.removeSearchParam("code"), null === ui && (console.error("No authorization code found in the URL"), window.close());
        const Ui = {
          type: `oauth_authentication_${ii.providerName}`,
          code: ui
        };
        for (const ii of (Ri = window.location.origin) === Si ? Pi : [Ri]) {
          var ei;
          null === (ei = window.opener) || void 0 === ei || ei.postMessage(Ui, ii)
        }
        var Ri;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Di.jsx)("div", {
        className: "AuthCallback",
        children: (0, Di.jsx)(ei.e, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);