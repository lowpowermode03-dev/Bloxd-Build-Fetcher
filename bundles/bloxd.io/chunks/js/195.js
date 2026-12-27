export const id = 195;
export const ids = [195];
export const modules = {
  10778: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => NZ
    });
    var aZ = QZ(1923),
      sZ = QZ(74),
      GZ = QZ(128),
      pZ = QZ(1979),
      yZ = QZ(2478),
      rZ = QZ(1395);

    function NZ() {
      const ZZ = (0, pZ.H)();
      return (0, sZ.useEffect)((() => {
        const fZ = GZ.currentUrl.getSearchParam("code");
        GZ.currentUrl.removeSearchParam("code"), null === fZ && (console.error("No authorization code found in the URL"), window.close());
        const QZ = {
          type: `oauth_authentication_${ZZ.providerName}`,
          code: fZ
        };
        for (const ZZ of (0, yZ.f)(window.location.origin)) {
          var aZ;
          null === (aZ = window.opener) || void 0 === aZ || aZ.postMessage(QZ, ZZ)
        }
        setTimeout((() => {
          window.close()
        }), 1e3)
      }), [ZZ.providerName]), (0, rZ.jsx)("div", {
        className: "AuthCallback",
        children: (0, rZ.jsx)(aZ.d, {
          showFace: !0,
          loading: !0
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);