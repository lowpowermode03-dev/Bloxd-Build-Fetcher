export const id = 197;
export const ids = [197];
export const modules = {
  10554: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      default: () => Mt
    });
    var kt = Bt(1912),
      St = Bt(69),
      Nt = Bt(122),
      gt = Bt(1989),
      Lt = Bt(782),
      Yt = Bt(471),
      Dt = Bt(2421);
    const dt = new URL(Lt.o[Yt.b.PRODUCTION]),
      xt = dt.origin,
      nt = [Dt.e, ...[dt.hostname, ...Yt.B].flatMap((tt => "bloxd.dev" === tt ? [tt] : [tt, `www.${tt}`]))].map((tt => `https://${tt}`));
    var Ut = Bt(1338);

    function Mt() {
      const tt = (0, gt.x)();
      return (0, St.useEffect)((() => {
        const rt = Nt.currentUrl.getSearchParam("code");
        Nt.currentUrl.removeSearchParam("code"), null === rt && (console.error("No authorization code found in the URL"), window.close());
        const Bt = {
          type: `oauth_authentication_${tt.providerName}`,
          code: rt
        };
        for (const tt of (St = window.location.origin) === xt ? nt : [St]) {
          var kt;
          null === (kt = window.opener) || void 0 === kt || kt.postMessage(Bt, tt)
        }
        var St;
        setTimeout((() => {
          window.close()
        }), 1e3)
      })), (0, Ut.jsx)("div", {
        className: "AuthCallback",
        children: (0, Ut.jsx)(kt.c, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);